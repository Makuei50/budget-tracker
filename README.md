# SpendWise

SpendWise is my personal budget tracker, built week by week. It started as a plain HTML page and is now a dashboard with a bit of real logic. In Week 6 it learned to work with numbers: it asks how much you plan to spend and how much you have spent, then works out what is left.

## What SpendWise does now

1. When the page loads, it asks you questions using `prompt()`: your name, your monthly budget, and what you spent on Food, Transport, Rent, Entertainment and Utilities (all in KSh).
2. It adds up your spending and works out your remaining balance and the percentage of your budget you used.
3. It prints a clearly labelled report in the browser console (F12, then the Console tab). To run it again, refresh the page.

Example of the console report:

```
===== SpendWise Budget Report =====
Monthly budget: KSh 13500.00
Total spent: KSh 11020.00
Remaining balance: KSh 2480.00
Budget used: 81.6%
Status: On track
```

## JavaScript concepts I used

- **Variables and data types:** `const` for values that never change (the currency), `let` for values that change (budget and spending numbers), strings for the name and messages, numbers for money.
- **User input:** `prompt()`, `parseFloat()` and `isNaN()`.
- **Conditions and loops:** `if` statements for status messages and a `while` loop that keeps asking until the input is valid.
- **Functions:** small functions that each do one job.
- **Template literals and `console.log()`** for the report.
- **An event listener** (`load`) so the program starts after the page has loaded.

## How variables are used

At the top of `script.js` I keep the application data: `monthlyBudget`, one variable per spending category (`foodSpent`, `transportSpent`, `rentSpent`, `entertainmentSpent`, `utilitiesSpent`) and `userName`. Values from the user are stored in these variables, then passed into the functions. Results such as `totalSpent` and `remaining` are `const` because they are calculated once per run.

## How user input is collected

`askForText()` asks for the name and uses a default if the user leaves it empty or cancels. `askForAmount()` asks for a number and checks it. If the answer is not a number, or is negative, it shows an alert and asks again. If the user cancels, the amount is treated as 0. This stops bad input like letters from breaking the calculations.

## How calculations are performed

- `calculateTotalSpent()` adds the five categories.
- `calculateRemaining()` subtracts total spending from the budget. A negative result means I overspent.
- `calculatePercentUsed()` divides spending by budget and multiplies by 100. It returns 0 if the budget is 0, so the program never divides by zero.
- `getBudgetStatus()` returns "Over budget", "Careful: you are almost at your limit" (90% or more), or "On track".

## How functions organize the code

Each function has one job: input (`askForText`, `askForAmount`), calculations, formatting (`formatMoney`) and output (`showReport`). `runSpendWise()` is the main function that calls them in order. This made the code easier to read and test, and I can reuse the same functions later when expenses come from the form.

## Files

- `index.html`: the dashboard structure. It loads `script.js` with `defer`.
- `style.css`: the layout and theme (CSS Grid, Flexbox, variables, dark mode).
- `script.js`: the budget logic described above.
- `README.md`: this file.

## How to run it

1. Clone or download the repository and keep all files in one folder.
2. Open `index.html` in a browser. Answer the prompts.
3. Press F12 and open the Console tab to see the report.

## Earlier weeks

- **Weeks 1 to 3:** HTML structure, CSS selectors, forms, a table and the navy and teal visual style.
- **Week 4:** the dashboard shell with a sidebar, header and six category cards, using CSS Grid, Flexbox, CSS variables, responsive design, card hover and focus animation, and a dark theme.

## Current limitations

The dashboard cards and the table still show sample data, and the Add Expense button does nothing yet. The JavaScript report only appears in the console and is not connected to the page. Connecting them is the next step.
