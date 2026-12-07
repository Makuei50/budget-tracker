// SpendWise Week 7: interactive budgeting
// Data lives in an array. User actions (events) change the array, then the page is redrawn from it.

const CURRENCY = "KSh";
const categories = ["Food", "Transport", "Rent", "Entertainment", "Savings", "Utilities"];

// Monthly limit for each category. Savings is a goal to reach, not money spent.
const budgets = { Food: 5000, Transport: 2000, Rent: 4000, Entertainment: 1500, Savings: 5000, Utilities: 1000 };

const icons = {
    Food: '<path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7a2 2 0 0 1-2 2M17 3c-2 2-3 4-3 7h3v11"/>',
    Transport: '<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M7 20v-3M17 20v-3"/>',
    Rent: '<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
    Entertainment: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>',
    Savings: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5c0-1 1-1.5 2.5-1.5s2.5.5 2.5 1.5-1 1.4-2.5 1.8-2.5.8-2.5 1.8 1 1.5 2.5 1.5 2.5-.5 2.5-1.5"/>',
    Utilities: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'
};

// Array of expense records (newest first)
let expenses = [
    { id: 1, name: "Dinner out", amount: 1500, category: "Food", date: "2026-12-07" },
    { id: 2, name: "Football match", amount: 500, category: "Entertainment", date: "2026-12-06" },
    { id: 3, name: "Phone airtime", amount: 200, category: "Utilities", date: "2026-12-05" },
    { id: 4, name: "Weekly savings", amount: 1500, category: "Savings", date: "2026-12-05" },
    { id: 5, name: "Video night", amount: 600, category: "Entertainment", date: "2026-12-04" },
    { id: 6, name: "Vegetables", amount: 800, category: "Food", date: "2026-12-04" },
    { id: 7, name: "Room rent", amount: 4000, category: "Rent", date: "2026-12-03" },
    { id: 8, name: "Water bill", amount: 500, category: "Utilities", date: "2026-12-03" },
    { id: 9, name: "Motorbike taxi", amount: 900, category: "Transport", date: "2026-12-02" },
    { id: 10, name: "Phone charging", amount: 220, category: "Utilities", date: "2026-12-02" },
    { id: 11, name: "Extra savings", amount: 1000, category: "Savings", date: "2026-12-02" },
    { id: 12, name: "Groceries", amount: 1500, category: "Food", date: "2026-12-01" },
    { id: 13, name: "Bus fare", amount: 300, category: "Transport", date: "2026-12-01" }
];
let nextId = 14;
let activeFilter = "All";

// Page elements
const cardsEl = document.getElementById("cards");
const tableBody = document.getElementById("expense-body");
const form = document.getElementById("expense-form");
const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const categoryInput = document.getElementById("expense-category");
const filterInput = document.getElementById("filter-category");
const messageEl = document.getElementById("form-message");
const bannerEl = document.getElementById("budget-message");

// ---------- Calculations ----------

function formatMoney(amount) {
    return CURRENCY + " " + amount.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

// Loop through the array and add up one category
function getTotalFor(category) {
    let total = 0;
    for (const expense of expenses) {
        if (expense.category === category) {
            total += expense.amount;
        }
    }
    return total;
}

// Total spent (Savings is not spending)
function calculateTotalSpent() {
    let total = 0;
    for (const category of categories) {
        if (category !== "Savings") {
            total += getTotalFor(category);
        }
    }
    return total;
}

function calculateTotalBudget() {
    let total = 0;
    for (const category of categories) {
        if (category !== "Savings") {
            total += budgets[category];
        }
    }
    return total;
}

function calculateRemaining(budget, spent) {
    return budget - spent;
}

function calculatePercentUsed(budget, spent) {
    if (budget === 0) {
        return 0;
    }
    return (spent / budget) * 100;
}

// ---------- Decisions (conditionals) ----------

// Decide the label and style of a category card
function getCardStatus(category, percent) {
    if (category === "Savings") {
        return percent >= 100 ? { label: "Goal reached", className: "" } : { label: Math.round(percent) + "% of goal", className: "" };
    }
    if (percent > 100) {
        return { label: "Over budget", className: "card-over" };
    }
    if (percent === 100) {
        return category === "Rent" ? { label: "Paid in full", className: "" } : { label: "Limit reached", className: "card-warn" };
    }
    if (percent >= 90) {
        return { label: Math.round(percent) + "% used", className: "card-warn" };
    }
    return { label: Math.round(percent) + "% used", className: "" };
}

// Decide the overall message shown in the banner
function getBudgetMessage(remaining, percent, overCategories) {
    if (remaining < 0) {
        return { text: "You are over budget by " + formatMoney(-remaining) + ". Over the limit in: " + overCategories.join(", ") + ".", className: "banner-danger" };
    }
    if (overCategories.length > 0) {
        return { text: "You still have " + formatMoney(remaining) + " left overall, but " + overCategories.join(", ") + " went over its limit.", className: "banner-warn" };
    }
    if (percent >= 90) {
        return { text: "Careful: only " + formatMoney(remaining) + " left this month.", className: "banner-warn" };
    }
    return { text: "You are on track. " + formatMoney(remaining) + " left this month.", className: "" };
}

// ---------- DOM updates ----------

function renderCards() {
    cardsEl.innerHTML = "";
    for (const category of categories) {
        const total = getTotalFor(category);
        const percent = calculatePercentUsed(budgets[category], total);
        const status = getCardStatus(category, percent);
        const left = budgets[category] - total;
        let rightText;
        if (category === "Savings") {
            rightText = left > 0 ? formatMoney(left) + " to go" : "Goal reached";
        } else {
            rightText = left >= 0 ? formatMoney(left) + " left" : formatMoney(-left) + " over";
        }

        const card = document.createElement("article");
        card.className = "card " + status.className;
        card.tabIndex = 0;
        card.setAttribute("aria-labelledby", "t-" + category);
        card.innerHTML = `
            <div class="card-head"><span class="card-icon"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[category]}</svg></span><span class="chip">${status.label}</span></div>
            <h3 class="card-title" id="t-${category}">${category}</h3>
            <p class="card-amount">${formatMoney(total)}</p>
            <div class="meter" role="progressbar" aria-label="${category} progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(Math.round(percent), 100)}"><span></span></div>
            <div class="card-foot"><span>of ${formatMoney(budgets[category])}${category === "Savings" ? " goal" : ""}</span><span>${rightText}</span></div>`;
        card.querySelector(".meter").style.setProperty("--used", Math.min(percent, 100) + "%");
        cardsEl.appendChild(card);
    }
}

function renderTable() {
    tableBody.innerHTML = "";
    let shown = 0;
    for (const expense of expenses) {
        if (activeFilter !== "All" && expense.category !== activeFilter) {
            continue;
        }
        const row = document.createElement("tr");
        const values = [expense.name, formatMoney(expense.amount), expense.category, expense.date];
        for (const value of values) {
            const cell = document.createElement("td");
            cell.textContent = value; // textContent keeps user text safe
            row.appendChild(cell);
        }
        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = expense.id;
        deleteButton.setAttribute("aria-label", "Delete " + expense.name);
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        tableBody.appendChild(row);
        shown++;
    }
    if (shown === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="empty">No expenses yet. Add one with the form.</td></tr>';
    }
}

function renderSummary() {
    const spent = calculateTotalSpent();
    const budget = calculateTotalBudget();
    const remaining = calculateRemaining(budget, spent);
    const percent = calculatePercentUsed(budget, spent);

    const overCategories = [];
    for (const category of categories) {
        if (category !== "Savings" && getTotalFor(category) > budgets[category]) {
            overCategories.push(category);
        }
    }

    const message = getBudgetMessage(remaining, percent, overCategories);
    bannerEl.textContent = message.text;
    bannerEl.className = "banner " + message.className;

    document.getElementById("summary-text").textContent = formatMoney(spent) + " spent of " + formatMoney(budget) + " budgeted";
    document.getElementById("sidebar-spent").textContent = formatMoney(spent);
    document.getElementById("sidebar-budget").textContent = formatMoney(budget);
    const meter = document.getElementById("sidebar-meter");
    meter.setAttribute("aria-valuenow", Math.min(Math.round(percent), 100));
    meter.style.setProperty("--used", Math.min(percent, 100) + "%");
}

function renderAll() {
    renderCards();
    renderTable();
    renderSummary();
}

function showMessage(text, type) {
    messageEl.textContent = text;
    messageEl.className = "form-message " + (type === "error" ? "is-error" : "is-success");
}

// ---------- Events ----------

function handleAddExpense(event) {
    event.preventDefault();
    const name = nameInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categoryInput.value;

    if (name === "") {
        showMessage("Please enter an expense name.", "error");
        nameInput.focus();
        return;
    }
    if (isNaN(amount) || amount <= 0) {
        showMessage("Please enter an amount greater than 0.", "error");
        amountInput.focus();
        return;
    }
    if (category === "") {
        showMessage("Please choose a category.", "error");
        categoryInput.focus();
        return;
    }

    expenses.unshift({ id: nextId++, name: name, amount: amount, category: category, date: new Date().toISOString().slice(0, 10) });
    form.reset();
    renderAll();

    let text = "Added " + name + " (" + formatMoney(amount) + ") to " + category + ".";
    if (category !== "Savings" && getTotalFor(category) > budgets[category]) {
        text += " This puts " + category + " over its budget.";
    }
    showMessage(text, "success");
}

function handleDelete(event) {
    const button = event.target.closest(".delete-btn");
    if (button === null) {
        return;
    }
    const id = Number(button.dataset.id);
    const index = expenses.findIndex(function (expense) { return expense.id === id; });
    if (index !== -1) {
        const removed = expenses.splice(index, 1)[0];
        renderAll();
        showMessage("Deleted " + removed.name + ".", "success");
    }
}

function handleFilter() {
    activeFilter = filterInput.value;
    renderTable();
}

// Fill both category menus from the categories array
for (const category of categories) {
    categoryInput.appendChild(new Option(category, category));
    filterInput.appendChild(new Option(category, category));
}

form.addEventListener("submit", handleAddExpense);
tableBody.addEventListener("click", handleDelete);
filterInput.addEventListener("change", handleFilter);

renderAll();
