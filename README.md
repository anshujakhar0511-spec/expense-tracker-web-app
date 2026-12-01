# SpendWise — Expense Tracker Web Application

SpendWise is a responsive, client-side personal finance tracker built with HTML, CSS and vanilla JavaScript. It helps a user record income and expenses, review spending patterns, set category-wise monthly budgets and export transaction data.

## Features

- Dashboard summary: balance, income, expenses and savings rate
- Add, edit and delete income/expense transactions
- Categories, dates, payment methods and optional notes
- Search, filter and sort transactions
- Spending chart for current month, current year or all time
- Top expense category breakdown
- Category-wise monthly budgets with over-budget indicators
- Light/dark theme
- CSV export
- Responsive layout for desktop, tablet and mobile
- Browser `localStorage` persistence (no account or backend required)

## Technologies

- HTML5 for semantic page structure
- CSS3 for responsive layout, themes and component styling
- JavaScript (ES6+) for application logic and DOM interaction
- Canvas API for the chart
- Web Storage API (`localStorage`) for local persistence
- Blob and URL APIs for CSV download
- Git and GitHub for version control and hosting

## Run locally

1. Download and extract the project ZIP.
2. Open the `expense-tracker-web-app` folder.
3. Double-click `index.html` to open it in a modern browser.

For a local development server, open the folder in VS Code and use the Live Server extension, or run `python -m http.server 8000` in the project folder and visit `http://localhost:8000`.

No build step, package installation or API key is required.

## Deploy to GitHub Pages

1. Sign in to GitHub and create a new **public** repository named `expense-tracker-web-app`.
2. In the repository, choose **Add file → Upload files**.
3. Upload `index.html`, `style.css`, `script.js`, and `README.md` from this folder. Keep `index.html` at the repository root.
4. Click **Commit changes**.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, select **Deploy from a branch**.
7. Select branch `main` and folder `/ (root)`, then click **Save**.
8. Wait for GitHub Pages to publish. The site URL will usually be:
   `https://YOUR-USERNAME.github.io/expense-tracker-web-app/`
9. Test the published URL on desktop and mobile.

GitHub Pages can take a few minutes to publish after the first deployment. Do not share your GitHub password or access token.

## Project structure

```text
expense-tracker-web-app/
├── index.html
├── style.css
├── script.js
├── README.md
└── REPORT_MATERIAL.md
```

## Data and privacy

Transactions and budgets are saved in the current browser's local storage. They are not sent to a server. Clearing browser site data can remove the saved records. This demo is intended for learning and personal demonstration; it is not a bank-connected accounting system. Avoid entering sensitive financial or banking credentials.

## Suggested test cases

| Test | Action | Expected result |
|---|---|---|
| Add expense | Add a ₹250 food expense | Expense total and balance update |
| Add income | Add ₹10,000 salary income | Income total and balance update |
| Edit record | Edit a saved transaction | Updated values appear in the table and summary |
| Delete record | Delete a transaction and confirm | Record is removed and totals recalculate |
| Search | Search for a description | Matching rows are shown |
| Filter | Select Income or a category | Only matching records appear |
| Budget | Set a Food & Dining budget | Budget progress is displayed |
| CSV | Click Export data | A CSV file downloads |
| Persistence | Refresh the page | Saved records remain in the same browser |
| Responsive UI | Open on a narrow screen | Layout adapts to mobile width |

## Limitations and future enhancements

- Data is stored locally in one browser and is not synchronized between devices.
- There is no authentication, cloud backup or bank integration.
- Future versions could add user accounts, a database, recurring transactions, multiple currencies, downloadable PDF reports and secure cloud synchronization.
