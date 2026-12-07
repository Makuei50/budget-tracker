# SpendWise

SpendWise is my personal budget tracker, built week by week. It began as a plain HTML page, became a dashboard in Week 4, and learned to calculate in Week 6. This week it became interactive: you can add and delete expenses, filter the table, and watch the cards, totals and messages update on the page straight away.

## Improvements made this week

- Expenses are now stored in an **array of objects** instead of separate variables.
- The six category cards, the table, the totals and the sidebar are **drawn by JavaScript** from that array. Nothing is typed by hand any more.
- The **Add expense form works**. It checks the input and shows a clear message if something is missing.
- Every row has a **Delete button**, and a **Show menu** filters the table by category.
- A **banner** tells me if I am on track, close to the limit, or over budget.
- The console report from Week 6 is replaced by results on the page. I reused the same calculation ideas (total, remaining, percent used) as functions.

## How conditionals are used

- **Form validation:** `if` statements check that the name is not empty, the amount is a number above 0, and a category is chosen. If not, an error message shows and the expense is not added.
- **Card status:** `getCardStatus()` decides the label and colour: "Over budget" above 100%, "Limit reached" at 100%, a warning from 90%, and "Goal reached" for savings. Rent at 100% says "Paid in full" because that is good news.
- **Banner message:** `getBudgetMessage()` chooses between on track, careful, and over budget, and lists which categories went over.
- **Empty table:** if no records match the filter, the table shows "No expenses yet".

## How arrays are used to store data

`expenses` is an array. Each item is an object like `{ id: 1, name: "Groceries", amount: 1500, category: "Food", date: "2026-12-01" }`. Adding uses `unshift()` so the newest is first, deleting uses `findIndex()` and `splice()`, and every category total is calculated from this array. The `categories` array holds the six category names, and the `budgets` object holds each limit.

## How loops are used

`for...of` loops go through the array to add up each category (`getTotalFor`), calculate the total spent and total budget, build the cards, build the table rows, find which categories are over budget, and fill the category menus.

## How the DOM is updated

The page is redrawn from the data. `renderCards()`, `renderTable()` and `renderSummary()` find elements with `getElementById` or `querySelector`, clear them, and create new content with `createElement`, `textContent`, `appendChild` and `innerHTML`. I use `textContent` for anything the user types, so typed text can never be treated as HTML. `renderAll()` calls the three together after every change. Progress bars are updated with a CSS variable (`--used`) and `aria-valuenow`.

## How events are handled

- `submit` on the form runs `handleAddExpense()`. I call `event.preventDefault()` so the page does not reload.
- `click` on the table body runs `handleDelete()`. One listener handles every Delete button (event delegation), including rows created later.
- `change` on the Show menu runs `handleFilter()`.

The flow is always the same: **user action, event, update the array, redraw the page.**

## Challenges and how I solved them

- **Deleting the right row when the table is filtered.** Row positions change when a filter is on, so each expense has its own `id` and the Delete button stores it in `data-id`. I find the record by `id`, not by position.
- **Savings is not spending.** If I counted savings as spending, my remaining balance was wrong. I excluded Savings from the spending totals and treated it as a goal with its own status text.
- **Keeping user text safe.** Building the table with `innerHTML` would let typed HTML run, so I used `textContent` for names and categories.
- **Messages that look the same for everyone.** I used the same status function for the cards and the banner so the page never says two different things.

## Files

- `index.html`: structure with empty containers that JavaScript fills.
- `style.css`: layout, theme variables, dark mode, card animation and the new warning and error styles.
- `script.js`: data, calculations, decisions, rendering and events.
- `README.md`: this file.

## How to run it

Keep all files in one folder and open `index.html` in a browser. Try adding an expense, leaving a field empty, adding Food until it goes over KSh 5,000, deleting a record, and using the Show menu.

## Current limitations

Data is kept in memory only, so refreshing the page resets it. Saving with `localStorage` is the next step.
