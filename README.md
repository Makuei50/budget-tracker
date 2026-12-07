# SpendWise Dashboard Shell

This is Week 4 of my budget tracker. I rebuilt the page as a dashboard with a sidebar, a header, and six category cards. Nothing here saves data yet. It is only the layout, filled with sample numbers in Kenyan shillings (KSh) because that is the money I actually use.

## What I built

- **Sidebar:** the SpendWise logo, four navigation links, and a small box showing how much of the December budget is used.
- **Header:** the page title and month on the left, a month label and my initials on the right.
- **Six category cards:** Food, Transport, Rent, Entertainment, Savings and Utilities. Each card shows an icon, a status label, the amount spent, a progress bar, and what is left.
- **Recent expenses table and Add expense form:** I kept these from earlier weeks and moved them below the cards. The button is still a placeholder.

I removed the embedded budgeting video so the dashboard stays clean. It is still in the Git history.

## How each part works

- **CSS Grid** controls the whole page. `body` has two columns (sidebar and content) and named areas: `sidebar`, `topbar`, `main`, `footer`. The cards also sit in a grid that fits as many columns as the space allows.
- **Flexbox** arranges things inside the pieces: the sidebar items, the header, and the inside of every card (icon and label in one row, amount, bar, then the footer text).
- **No absolute positioning** is used for layout. The sidebar uses `position: sticky` so it stays in view while the page scrolls.
- **CSS variables** are defined on `:root`: brand, accent, surface, background, primary text and secondary text, plus a few more for borders, bars and shadows. The rest of the stylesheet only uses these variables for colour.
- **Responsive design:** below 768px the grid becomes one column. The sidebar moves to the top with its links in a row, and the cards, table and form stack.
- **Card micro-interactions:** on hover and keyboard focus a card lifts up 4px and its shadow grows. It takes 200ms and only uses `transform` and `box-shadow`. Cards have `tabindex="0"` so you can reach them with Tab. If someone has reduced motion turned on, the lift is switched off.
- **Dark theme (stretch goal):** inside `@media (prefers-color-scheme: dark)` I only override the `:root` variables. No other rules change.

## Files

- `index.html`: the structure (sidebar, header, cards, table, form, footer).
- `style.css`: variables, dark theme, Grid layout, Flexbox components, card animation, and the responsive rules.
- `README.md`: this file.

## How to view it

1. Clone or download the repository.
2. Open `index.html` in a browser. Keep `style.css` in the same folder.
3. Google Fonts need an internet connection.

## How to test responsiveness

Open DevTools (F12), turn on the Device Toolbar (Ctrl+Shift+M), and check these widths: 1280px (sidebar plus 3 card columns), 768px (sidebar plus 2 card columns), 767px (single column) and 375px (phone). To see the dark theme, switch your system to dark mode or use DevTools Rendering and set `prefers-color-scheme: dark`.

## Current limitations

This is still static HTML and CSS. The amounts are sample data and the Add expense button does nothing yet. JavaScript comes later.
