(() => {
  "use strict";

  const STORAGE_KEY = "spendwise.transactions.v1";
  const BUDGET_KEY = "spendwise.budgets.v1";
  const THEME_KEY = "spendwise.theme.v1";
  const categories = {
    expense: [
      ["Food & Dining", "🍜"], ["Shopping", "🛍️"], ["Transport", "🚗"],
      ["Bills & Utilities", "💡"], ["Entertainment", "🎬"], ["Health", "💊"],
      ["Education", "📚"], ["Travel", "✈️"], ["Other", "📦"]
    ],
    income: [
      ["Salary", "💼"], ["Freelance", "🧑‍💻"], ["Investment", "📈"],
      ["Gift", "🎁"], ["Other", "💰"]
    ]
  };
  const $ = (id) => document.getElementById(id);
  const money = (value) => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 2
  }).format(Number(value) || 0);
  const todayISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  };
  const safeParse = (key, fallback) => {
    try { const parsed = JSON.parse(localStorage.getItem(key)); return parsed ?? fallback; }
    catch { return fallback; }
  };
  let transactions = safeParse(STORAGE_KEY, []);
  let budgets = safeParse(BUDGET_KEY, {});
  let currentType = "expense";
  let showAll = false;
  let toastTimer;

  if (!Array.isArray(transactions)) transactions = [];
  if (!budgets || typeof budgets !== "object" || Array.isArray(budgets)) budgets = {};

  const categoryEmoji = (name) => {
    for (const group of Object.values(categories)) {
      const found = group.find(([label]) => label === name);
      if (found) return found[1];
    }
    return "📌";
  };
  const persist = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    localStorage.setItem(BUDGET_KEY, JSON.stringify(budgets));
  };
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
  const dateLabel = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day:"2-digit", month:"short", year:"numeric"
  });
  const monthKey = (iso) => String(iso || "").slice(0,7);
  const isCurrentMonth = (tx) => monthKey(tx.date) === todayISO().slice(0,7);
  const toast = (message) => {
    $("toast").textContent = message;
    $("toast").classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2600);
  };

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
    $("themeToggle").textContent = theme === "dark" ? "☾" : "☼";
  }

  function populateCategorySelects() {
    const fill = (select, list, includeAll = false) => {
      select.innerHTML = (includeAll ? '<option value="all">All categories</option>' : "") +
        list.map(([name]) => `<option value="${escapeHTML(name)}">${escapeHTML(name)}</option>`).join("");
    };
    fill($("category"), categories[currentType]);
    fill($("budgetCategory"), categories.expense);
    const all = [...new Set([...categories.expense, ...categories.income].map(x => x[0]))]
      .map(name => [name, categoryEmoji(name)]);
    fill($("categoryFilter"), all, true);
  }

  function totals(list) {
    return list.reduce((acc, tx) => {
      if (tx.type === "income") acc.income += Number(tx.amount);
      else acc.expense += Number(tx.amount);
      return acc;
    }, { income:0, expense:0 });
  }

  function renderSummary() {
    const {income, expense} = totals(transactions);
    $("totalBalance").textContent = money(income - expense);
    $("totalIncome").textContent = money(income);
    $("totalExpense").textContent = money(expense);
    $("savingsRate").textContent = income > 0 ? `${Math.round(((income-expense)/income)*100)}%` : "0%";
  }

  function getVisibleTransactions() {
    const search = $("searchInput").value.trim().toLowerCase();
    const type = $("typeFilter").value;
    const category = $("categoryFilter").value;
    const sort = $("sortFilter").value;
    let result = transactions.filter(tx => {
      const matchesSearch = !search || [tx.description,tx.category,tx.notes,tx.payment].join(" ").toLowerCase().includes(search);
      return matchesSearch && (type === "all" || tx.type === type) && (category === "all" || tx.category === category);
    });
    result.sort((a,b) => {
      if (sort === "oldest") return a.date.localeCompare(b.date);
      if (sort === "highest") return Number(b.amount)-Number(a.amount);
      if (sort === "lowest") return Number(a.amount)-Number(b.amount);
      return b.date.localeCompare(a.date) || (b.createdAt || 0)-(a.createdAt || 0);
    });
    return result;
  }

  function renderTransactions() {
    const all = getVisibleTransactions();
    const visible = showAll ? all : all.slice(0,6);
    $("transactionRows").innerHTML = visible.map(tx => `
      <tr>
        <td><div class="transaction-name"><span class="transaction-emoji">${categoryEmoji(tx.category)}</span><span><strong>${escapeHTML(tx.description)}</strong><small>${escapeHTML(tx.payment || "Other")}</small></span></div></td>
        <td><span class="category-pill">${escapeHTML(tx.category)}</span></td>
        <td>${dateLabel(tx.date)}</td>
        <td><span class="type-pill ${tx.type}">${tx.type === "income" ? "Income" : "Expense"}</span></td>
        <td class="${tx.type === "income" ? "amount-income" : "amount-expense"}">${tx.type === "income" ? "+" : "−"}${money(tx.amount)}</td>
        <td><div class="row-actions"><button class="row-action" data-edit="${tx.id}" title="Edit transaction" aria-label="Edit ${escapeHTML(tx.description)}">✎</button><button class="row-action" data-delete="${tx.id}" title="Delete transaction" aria-label="Delete ${escapeHTML(tx.description)}">×</button></div></td>
      </tr>`).join("");
    $("transactionsEmpty").classList.toggle("hidden", visible.length > 0);
    $("transactionCount").textContent = `${all.length} transaction${all.length === 1 ? "" : "s"}${all.length > 6 && !showAll ? " · showing 6" : ""}`;
    $("viewAllButton").classList.toggle("hidden", all.length <= 6);
    $("viewAllButton").innerHTML = showAll ? 'Show less <span>↑</span>' : 'View all <span>→</span>';
  }

  function selectedForPeriod() {
    const period = $("chartPeriod").value;
    return transactions.filter(tx => {
      if (period === "month") return isCurrentMonth(tx);
      if (period === "year") return String(tx.date).startsWith(String(new Date().getFullYear()));
      return true;
    });
  }

  function drawChart() {
    const canvas = $("spendingChart");
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, rect.width*dpr);
    canvas.height = Math.max(1, rect.height*dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr,dpr);
    const w = rect.width, h = rect.height;
    const dark = document.documentElement.dataset.theme === "dark";
    const muted = dark ? "#9ba7bb" : "#8992a5";
    const grid = dark ? "#2a3548" : "#edf0f5";
    const list = selectedForPeriod();
    $("chartEmpty").classList.toggle("hidden", list.length > 0);
    const period = $("chartPeriod").value;
    const labels = [];
    if (period === "month") {
      for (let i=1;i<=new Date().getDate();i++) labels.push(String(i));
    } else if (period === "year") {
      labels.push("Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec");
    } else {
      const keys = [...new Set(list.map(tx=>monthKey(tx.date)))].sort().slice(-8);
      keys.forEach(k=>labels.push(k ? new Date(`${k}-01T00:00:00`).toLocaleDateString("en-IN",{month:"short",year:"2-digit"}) : ""));
      if (!labels.length) labels.push("No data");
    }
    const income = labels.map((_,i)=>0), expense = labels.map((_,i)=>0);
    list.forEach(tx => {
      let index = -1;
      if (period === "month") index = Number(tx.date.slice(8,10))-1;
      else if (period === "year") index = Number(tx.date.slice(5,7))-1;
      else {
        const keys = [...new Set(list.map(t=>monthKey(t.date)))].sort().slice(-8);
        index = keys.indexOf(monthKey(tx.date));
      }
      if (index >= 0 && index < labels.length) (tx.type === "income" ? income : expense)[index] += Number(tx.amount);
    });
    const max = Math.max(1,...income,...expense)*1.15;
    const left=34,right=8,top=12,bottom=27,plotW=w-left-right,plotH=h-top-bottom;
    ctx.font = "10px DM Sans"; ctx.fillStyle=muted; ctx.strokeStyle=grid; ctx.lineWidth=1;
    for(let i=0;i<4;i++){
      const y=top+(plotH/3)*i;
      ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(w-right,y);ctx.stroke();
      ctx.textAlign="right";ctx.fillText(i===0?shortMoney(max):i===1?shortMoney(max*2/3):i===2?shortMoney(max/3):"0",left-7,y+3);
    }
    const step=plotW/Math.max(1,labels.length), barW=Math.min(13,step*.27);
    labels.forEach((label,i)=>{
      const x=left+step*i+step/2;
      const ih=income[i]/max*plotH, eh=expense[i]/max*plotH;
      ctx.fillStyle="#7165e9"; roundRect(ctx,x-barW-2,top+plotH-ih,barW,ih,4);
      ctx.fillStyle="#f0a5a5"; roundRect(ctx,x+2,top+plotH-eh,barW,eh,4);
      if (labels.length <= 12 || i % Math.ceil(labels.length/10)===0) {
        ctx.fillStyle=muted;ctx.textAlign="center";ctx.fillText(label,x,h-7);
      }
    });
  }
  function shortMoney(v) { return v >= 100000 ? `₹${(v/100000).toFixed(1)}L` : v >= 1000 ? `₹${(v/1000).toFixed(0)}k` : `₹${Math.round(v)}`; }
  function roundRect(ctx,x,y,w,h,r) {
    if (h <= 0) return;
    ctx.beginPath();ctx.roundRect(x,y,w,h,[Math.min(r,w/2),Math.min(r,w/2),0,0]);ctx.fill();
  }

  function renderCategories() {
    const expenses = selectedForPeriod().filter(tx=>tx.type==="expense");
    const sums = {};
    expenses.forEach(tx=>sums[tx.category]=(sums[tx.category]||0)+Number(tx.amount));
    const sorted = Object.entries(sums).sort((a,b)=>b[1]-a[1]).slice(0,5);
    const total = sorted.reduce((s,x)=>s+x[1],0);
    $("categoryBreakdown").innerHTML = sorted.length ? sorted.map(([name,value])=>`
      <div class="category-row">
        <span class="category-emoji">${categoryEmoji(name)}</span>
        <div class="category-info"><strong>${escapeHTML(name)}</strong><div class="progress-track"><div class="progress-fill" style="width:${total?value/total*100:0}%"></div></div><small>${total?Math.round(value/total*100):0}% of shown spending</small></div>
        <span class="category-value">${money(value)}</span>
      </div>`).join("") : '<div class="empty-state compact">No expenses in this period yet.</div>';
    $("categoryPeriodLabel").textContent = $("chartPeriod").selectedOptions[0].textContent;
  }

  function renderBudgets() {
    const monthExpenses = transactions.filter(tx=>tx.type==="expense" && isCurrentMonth(tx));
    const entries = Object.entries(budgets).filter(([,limit])=>Number(limit)>0);
    $("budgetList").innerHTML = entries.length ? entries.map(([category,limit])=>{
      const spent=monthExpenses.filter(tx=>tx.category===category).reduce((s,tx)=>s+Number(tx.amount),0);
      const pct=spent/Number(limit)*100, over=pct>100;
      return `<div class="budget-item"><div class="budget-item-top"><strong>${categoryEmoji(category)} &nbsp;${escapeHTML(category)}</strong><button class="row-action" data-remove-budget="${escapeHTML(category)}" title="Remove budget">×</button></div><div class="budget-numbers"><span>Spent <strong>${money(spent)}</strong></span><span>Limit ${money(limit)}</span></div><div class="budget-track"><div class="budget-fill ${over?"over":""}" style="width:${Math.min(100,pct)}%"></div></div><div class="budget-note">${over?`Over budget by ${money(spent-limit)}`:`${money(limit-spent)} remaining`} · ${Math.round(pct)}% used</div></div>`;
    }).join("") : '<div class="empty-state compact">Set a monthly budget to monitor your spending.</div>';
  }

  function renderAll() {
    renderSummary();renderTransactions();renderCategories();renderBudgets();drawChart();
  }

  function openModal(id) { $(id).classList.remove("hidden"); }
  function closeModal(id) { $(id).classList.add("hidden"); }
  function setType(type) {
    currentType=type;
    document.querySelectorAll(".type-option").forEach(btn=>btn.classList.toggle("active",btn.dataset.type===type));
    populateCategorySelects();
  }
  function resetTransactionForm() {
    $("transactionForm").reset();$("transactionId").value="";$("date").value=todayISO();
    $("modalTitle").textContent="Add transaction";$("saveTransactionButton").textContent="Save transaction";setType("expense");
  }
  function startEdit(id) {
    const tx=transactions.find(item=>item.id===id);if(!tx)return;
    setType(tx.type);
    $("transactionId").value=tx.id;$("description").value=tx.description;$("amount").value=tx.amount;
    $("category").value=tx.category;$("date").value=tx.date;$("payment").value=tx.payment||"Other";$("notes").value=tx.notes||"";
    $("modalTitle").textContent="Edit transaction";$("saveTransactionButton").textContent="Update transaction";
    openModal("transactionModal");
  }
  function saveTransaction(event) {
    event.preventDefault();
    const description=$("description").value.trim(), amount=Number($("amount").value);
    if(!description || !Number.isFinite(amount) || amount<=0){toast("Enter a description and an amount greater than zero.");return;}
    const id=$("transactionId").value;
    const old=transactions.find(tx=>tx.id===id);
    const tx={id:id||`${Date.now()}-${Math.random().toString(16).slice(2)}`,description,amount,type:currentType,category:$("category").value,date:$("date").value,payment:$("payment").value,notes:$("notes").value.trim(),createdAt:old?.createdAt||Date.now()};
    if(id) transactions=transactions.map(item=>item.id===id?tx:item);else transactions.push(tx);
    persist();closeModal("transactionModal");resetTransactionForm();renderAll();toast(id?"Transaction updated.":"Transaction added.");
  }
  function saveBudget(event) {
    event.preventDefault();
    const category=$("budgetCategory").value, amount=Number($("budgetAmount").value);
    if(!Number.isFinite(amount)||amount<=0){toast("Enter a budget greater than zero.");return;}
    budgets[category]=amount;persist();closeModal("budgetModal");$("budgetForm").reset();renderBudgets();toast("Monthly budget saved.");
  }
  function deleteTransaction(id) {
    const tx=transactions.find(item=>item.id===id);if(!tx)return;
    if(!confirm(`Delete "${tx.description}"? This cannot be undone.`))return;
    transactions=transactions.filter(item=>item.id!==id);persist();renderAll();toast("Transaction deleted.");
  }
  function exportCSV() {
    if(!transactions.length){toast("There are no transactions to export yet.");return;}
    const headers=["Description","Amount (INR)","Type","Category","Date","Payment method","Notes"];
    const rows=transactions.map(tx=>[tx.description,tx.amount,tx.type,tx.category,tx.date,tx.payment,tx.notes]);
    const csv=[headers,...rows].map(row=>row.map(value=>`"${String(value??"").replace(/"/g,'""')}"`).join(",")).join("\r\n");
    const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="spendwise-transactions.csv";a.click();URL.revokeObjectURL(url);toast("CSV export downloaded.");
  }

  $("todayLabel").textContent=new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"}).toUpperCase();
  setTheme(safeParse(THEME_KEY,"light")==="dark"?"dark":"light");
  populateCategorySelects();$("date").value=todayISO();
  $("addTopButton").addEventListener("click",()=>{resetTransactionForm();openModal("transactionModal");});
  $("transactionForm").addEventListener("submit",saveTransaction);
  $("budgetForm").addEventListener("submit",saveBudget);
  document.querySelectorAll(".type-option").forEach(btn=>btn.addEventListener("click",()=>setType(btn.dataset.type)));
  document.querySelectorAll("[data-close]").forEach(btn=>btn.addEventListener("click",()=>closeModal(btn.dataset.close)));
  document.querySelectorAll(".modal-backdrop").forEach(backdrop=>backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeModal(backdrop.id);}));
  $("manageBudgetButton").addEventListener("click",()=>openModal("budgetModal"));
  $("themeToggle").addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
  ["searchInput","typeFilter","categoryFilter","sortFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",()=>{showAll=false;renderTransactions();}));
  $("chartPeriod").addEventListener("change",()=>{renderCategories();drawChart();});
  $("viewAllButton").addEventListener("click",()=>{showAll=!showAll;renderTransactions();});
  $("clearFilters").addEventListener("click",()=>{$("searchInput").value="";$("typeFilter").value="all";$("categoryFilter").value="all";$("sortFilter").value="newest";showAll=false;renderTransactions();});
  $("sidebarExport").addEventListener("click",exportCSV);
  $("mobileMenu").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
  $("transactionRows").addEventListener("click",e=>{
    const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");
    if(edit)startEdit(edit.dataset.edit);if(del)deleteTransaction(del.dataset.delete);
  });
  $("budgetList").addEventListener("click",e=>{
    const btn=e.target.closest("[data-remove-budget]");if(!btn)return;
    delete budgets[btn.dataset.removeBudget];persist();renderBudgets();toast("Budget removed.");
  });
  window.addEventListener("resize",drawChart);
  window.addEventListener("storage",e=>{if(e.key===STORAGE_KEY||e.key===BUDGET_KEY){transactions=safeParse(STORAGE_KEY,[]);budgets=safeParse(BUDGET_KEY,{});renderAll();}});
  renderAll();
})();