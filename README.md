# Personal Budget & Expense Tracker

A beginner-friendly personal budget and expense tracker built with HTML and CSS. The project is developed week by week as part of a learning assignment.

## Week 3: Visual identity and CSS design

For Week 3, I improved the visual appearance of the existing Budget Tracker without adding new HTML structure or functionality. I used a consistent navy, teal, and light-neutral color palette to give the application a clean and professional look.

### Design choices

- **Color palette:** Deep navy is used for the main identity and table header. Teal highlights the Add Expense card and primary button. Light grey-blue tones provide a calm page background and subtle alternating table rows.
- **Typography:** Google Fonts are loaded from the stylesheet. Manrope is used for headings and table headings, while DM Sans is used for body text, labels, form controls, and buttons.
- **Cards and spacing:** The page heading has a contrasting header background. The Add Expense form and Your Expenses table have white card backgrounds, rounded corners, borders, and soft shadows. Supporting sections use the same card language.
- **Form styling:** Inputs and the category dropdown have consistent heights, padding, borders, rounded corners, and a visible keyboard-focus state. The button uses the teal accent color and a hover effect.
- **Table styling:** The table has a dark header, clear cell padding, borders, alternating row backgrounds, rounded outer corners, and a row hover effect.
- **Responsive design:** The form changes to a single-column layout on smaller screens, and the table can scroll horizontally when needed.

## Project files

- **`index.html`** — Contains the existing page structure and content:
  - Page header with logo, title, and description.
  - Add Expense form with name, amount, and category fields.
  - Your Expenses table with five sample expense records.
  - Collapsible usage instructions.
  - Embedded budgeting video and footer.
- **`style.css`** — Controls the visual design:
  - CSS variables for the shared color palette.
  - Google Fonts import and typography hierarchy.
  - Header, card, form, button, table, and footer styling.
  - Spacing, padding, borders, border-radius, and shadows.
  - Hover and focus states.
  - Responsive layout for smaller screens.
- **`README.md`** — Explains the project, design decisions, files, and current limitations.

## How to view the project

1. Clone or download this repository.
2. Open `index.html` in a web browser.
3. Keep `style.css` in the same folder so the stylesheet loads correctly.
4. An internet connection is required for Google Fonts and the embedded YouTube video.

## Current limitations

This is still a static HTML and CSS project. The expense rows are sample data, and the Add Expense button does not add or save records yet. JavaScript and data storage have not been added as part of this week's visual design task.

## Earlier skills practised

- Semantic HTML page sections and headings.
- Form labels, text and number inputs, and a select dropdown.
- HTML table structure and sample records.
- Images, embedded video, and collapsible content.
- CSS element, class, ID, descendant, direct-child, and pseudo-class selectors.
