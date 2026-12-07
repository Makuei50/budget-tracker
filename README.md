# Personal Budget & Expense Tracker

A beginner-friendly personal budget and expense tracker built with plain HTML and CSS. This project is being developed week by week as part of a learning assignment.

## Week 2: What I built

This version expands the static Week 1 page with a structured expenses table, a properly grouped expense form, multimedia content, a collapsible help section, and more advanced CSS selectors.

## Project files

- **`index.html`** — Contains the page structure and content:
  - A page header with a small logo, title, and description.
  - An Add Expense form with fields for the expense name, amount, and category.
  - A category dropdown with Food, Transport, Rent, Entertainment, and Other.
  - A Your Expenses table with four columns and five sample expense records.
  - A collapsible How to use this tracker section using `<details>` and `<summary>`.
  - An embedded budgeting video using an `<iframe>`.
  - A footer.
- **`style.css`** — Controls the appearance of the page:
  - Base typography, colors, spacing, and layout.
  - Form and button styling.
  - Table borders, cell padding, a colored header, alternating row colors, and row hover effects.
  - Responsive video sizing and small-screen layout.
  - Element, class, ID, descendant, direct-child, and pseudo-class selectors.

## HTML and CSS features practised

- Semantic page sections and headings.
- HTML form, labels, text and number inputs, and a select dropdown.
- Table structure using `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, and `<td>`.
- Image attributes: `src`, `alt`, and `width`.
- Embedded video attributes: `src`, `title`, `width`, `height`, and `frameborder`.
- Collapsible content with `<details>` and `<summary>`.
- CSS selectors including `.expenses-section td`, `#add-expense > form`, `tr:nth-child(even)`, `input:not([type="submit"])`, and `input:focus`.
- Hover styling with `:hover` and a pointer cursor on the button.

## How to view the project

1. Clone or download this repository.
2. Open `index.html` in a web browser.
3. Keep `style.css` in the same folder so the stylesheet loads correctly.
4. An internet connection is needed to load the embedded YouTube video.

## Current limitations

This is still a static HTML and CSS project. The expense rows are sample data, and the Add Expense button does not add or save records yet. JavaScript and data storage will be introduced in later weeks.

## Future development

The project will be extended in later weeks with JavaScript functionality and additional features as the course progresses.
