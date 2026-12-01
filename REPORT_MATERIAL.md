# Internship / Project Report Material
## Project: Design and Development of SpendWise — Expense Tracker Web Application

> **Academic honesty note:** Use this material as a project report for work you actually perform. Do not state that you completed a company internship, received company supervision, or worked for an organization unless that is true. If your college requires an internship certificate, obtain an authentic certificate from a training provider or employer and confirm that a self-directed project is acceptable.

## 1. Abstract

SpendWise is a responsive web-based expense tracking application developed using HTML5, CSS3 and JavaScript. The main purpose of the application is to help an individual record daily income and expenses, understand spending habits and manage category-wise monthly budgets. The dashboard presents a summary of total balance, income, expenses and savings rate. Users can add, edit, delete, search, filter and sort transactions. A visual chart and category breakdown provide an overview of financial activity, while the budget module compares monthly spending with user-defined limits. Data is stored in the browser using the Web Storage API, and transaction records can be exported in CSV format. The project demonstrates front-end development, DOM manipulation, event handling, data processing, responsive design and browser storage.

## 2. Introduction

Managing personal expenses is an important part of financial planning. When purchases are recorded in different places or not recorded at all, it can become difficult to understand where money is being spent. A simple digital expense tracker provides a centralized way to record financial activity and review it.

SpendWise is designed as a lightweight browser application. It does not require a user account, server or database for its current version. The interface is divided into a dashboard, transaction area, spending insights and monthly budget section. The application is suitable as an educational project for demonstrating the fundamentals of modern client-side web development.

## 3. Problem Statement

People may find it difficult to maintain a consistent record of daily expenses, compare income with spending and follow a monthly budget. Manual records can be inconvenient to search and summarize. The proposed system addresses this problem by providing a simple interface to enter, categorize, review and export transactions.

## 4. Objectives

1. Develop a responsive and user-friendly expense tracking interface.
2. Allow users to record both income and expenses.
3. Organize transactions by category, date and payment method.
4. Provide search, filter and sorting functions.
5. Calculate balance, total income, total expenses and savings rate.
6. Visualize spending trends and category-wise expenses.
7. Allow users to define monthly category budgets.
8. Store data in the browser and support CSV export.
9. Publish the project source code and live demonstration using GitHub and GitHub Pages.

## 5. Scope

The current version is intended for an individual user on a single browser. It supports manual entry of transactions, local storage, dashboard summaries, category budgets and CSV export. It does not connect to bank accounts, process payments or synchronize records across devices.

## 6. Tools and Technologies

### HTML5
HTML defines the structure of the application, including the sidebar, dashboard cards, transaction table, forms, chart canvas and modal dialogs. Semantic elements such as `header`, `main`, `section`, `nav`, `form` and `table` help organize the page.

### CSS3
CSS controls the visual appearance, colors, spacing, typography, cards, progress bars, responsive layout and light/dark themes. Media queries adapt the interface to smaller screens.

### JavaScript
JavaScript handles application behavior. It validates form values, creates and updates transaction records, calculates totals, filters and sorts records, renders the chart and updates the interface when users interact with controls.

### Browser localStorage
The Web Storage API stores transactions and budgets as JSON strings in the user's browser. This allows data to remain available after a page refresh in the same browser.

### Canvas API
The Canvas API draws the income and expense bar chart. The chart is generated from transaction data selected by the chosen time period.

### Git and GitHub
Git is a version control system used to track source-code changes. GitHub hosts the project repository and provides a platform to share the source code. GitHub Pages can publish the static website.

## 7. System Requirements

### Hardware
- Computer or laptop
- Minimum 2 GB RAM recommended
- Keyboard, mouse or touchpad
- Internet connection for Google Fonts and GitHub deployment (the app itself can run locally without a backend)

### Software
- Windows, macOS or Linux
- Modern browser such as Chrome, Edge or Firefox
- Visual Studio Code or another text editor (optional)
- Git and GitHub account for repository hosting

## 8. System Design and Modules

### 8.1 Dashboard module
Displays total balance, income, expenses and savings rate. These values are recalculated from the transaction list.

### 8.2 Transaction management module
Provides a form to add or edit a transaction. Each record contains a description, amount, type, category, date, payment method and optional notes. A delete action removes a selected record after confirmation.

### 8.3 Search and filter module
Allows users to search transaction descriptions, categories, notes and payment methods. Type and category filters narrow the results. Sorting options include newest, oldest, highest amount and lowest amount.

### 8.4 Spending insights module
Groups transaction values by month or year and draws income and expense bars on a canvas. A category breakdown ranks expense categories by total amount.

### 8.5 Budget module
Stores a monthly spending limit for each selected expense category. The system calculates the amount spent in the current month and displays the percentage used. A visual warning appears when spending exceeds the defined limit.

### 8.6 Data export module
Converts transaction records into comma-separated values (CSV) and triggers a browser download. This allows users to open the records in spreadsheet software.

## 9. Working of the Application

1. The browser loads `index.html` and applies the styles from `style.css`.
2. `script.js` reads transaction and budget data from localStorage.
3. The dashboard calculates income, expenses, balance and savings rate.
4. When the user submits the transaction form, JavaScript validates the input and adds or updates a record.
5. The updated data is saved as JSON in localStorage.
6. The interface is re-rendered to show updated summaries, transactions, charts and budgets.
7. Search, filter and sort controls display a selected view without deleting the original records.
8. The export feature creates a CSV file from the saved transaction data.

## 10. Data Structure

A transaction is stored as a JavaScript object similar to the following example:

```javascript
{
  id: "unique-record-id",
  description: "Grocery shopping",
  amount: 850,
  type: "expense",
  category: "Food & Dining",
  date: "2026-12-01",
  payment: "UPI",
  notes: "Weekly groceries",
  createdAt: 1796150000000
}
```

The application stores an array of transaction objects under the localStorage key `spendwise.transactions.v1`. Monthly category budgets are stored under `spendwise.budgets.v1`.

## 11. Testing

Perform the following tests after running the application and record the actual results:

| Test case | Test procedure | Expected result |
|---|---|---|
| Add income | Enter a valid salary record | Income and balance update |
| Add expense | Enter a valid expense | Expense and balance update |
| Form validation | Submit with a missing description or invalid amount | Record is not saved |
| Edit transaction | Change a saved transaction | Updated record is displayed |
| Delete transaction | Confirm deletion | Selected record is removed |
| Search | Search for an existing description | Matching transaction is displayed |
| Category filter | Choose a category | Only that category is displayed |
| Budget | Set a category limit | Spending progress appears |
| Over-budget state | Add expenses beyond the limit | Warning color and over-budget message appear |
| Data persistence | Refresh the page | Saved records remain |
| CSV export | Export transaction data | CSV file downloads |
| Responsive layout | View on mobile-sized screen | Layout adapts to screen width |

## 12. Advantages

- Simple interface for recording income and expenses.
- Immediate calculation of financial summaries.
- Search, filter and sort functionality.
- Visual spending and budget information.
- No server setup or account required for the demo.
- CSV export for further analysis.
- Responsive layout for different screen sizes.

## 13. Limitations

- Data is stored only in the current browser.
- Clearing browser data may remove saved transactions.
- There is no login or cloud synchronization.
- Transactions must be entered manually.
- It is not a bank-connected financial service and does not provide professional financial advice.

## 14. Future Scope

Possible future improvements include secure user authentication, a cloud database, synchronization across devices, recurring transaction reminders, multiple-currency support, PDF reports, receipt image attachments and integration with authorized financial data providers.

## 15. Conclusion

SpendWise demonstrates how core front-end technologies can be combined to create a useful personal finance application. The project implements transaction management, data persistence, financial calculations, data visualization, budget monitoring and CSV export. Developing this application provides practical experience in HTML, CSS, JavaScript, responsive user interface design, browser APIs, testing and publishing a static website. The project can be extended with backend services and secure cloud storage in a future version.

## 16. References

- MDN Web Docs — HTML: https://developer.mozilla.org/en-US/docs/Web/HTML
- MDN Web Docs — CSS: https://developer.mozilla.org/en-US/docs/Web/CSS
- MDN Web Docs — JavaScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- MDN Web Docs — Web Storage API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API
- GitHub Docs — GitHub Pages: https://docs.github.com/en/pages
- GitHub Docs — Uploading project files: https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository

## 17. Evidence to add before submission

Add your own screenshots after running the application:
1. Full dashboard with sample records.
2. Add transaction form.
3. Transaction list showing search/filter results.
4. Spending chart and category breakdown.
5. Monthly budget section.
6. GitHub repository page.
7. Published GitHub Pages website.

Use sample/demo amounts only in screenshots. Do not include real bank details or sensitive personal financial information.
