// SpendWise JavaScript foundation (Week 6)
// When the page finishes loading, SpendWise asks for your budget and spending,
// does the calculations, and prints a labelled report in the browser console.

// A constant: this value never changes while the program runs
const CURRENCY = "KSh";

// Variables that hold the application data (filled in from user input)
let userName = "";          // string
let monthlyBudget = 0;      // number
let foodSpent = 0;
let transportSpent = 0;
let rentSpent = 0;
let entertainmentSpent = 0;
let utilitiesSpent = 0;

// ---------- Input functions ----------

// Ask for text. If the user cancels or leaves it empty, use the fallback.
function askForText(message, fallback) {
    const answer = prompt(message, fallback);
    if (answer === null || answer.trim() === "") {
        return fallback;
    }
    return answer.trim();
}

// Ask for a number. Keeps asking until the answer is a valid amount (0 or more).
// Cancel counts as 0.
function askForAmount(message) {
    while (true) {
        const answer = prompt(message, "0");
        if (answer === null) {
            return 0;
        }
        const amount = parseFloat(answer);
        if (!isNaN(amount) && amount >= 0) {
            return amount;
        }
        alert("Please enter a number that is 0 or more.");
    }
}

// ---------- Calculation functions ----------

function calculateTotalSpent(food, transport, rent, entertainment, utilities) {
    return food + transport + rent + entertainment + utilities;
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

function getBudgetStatus(remaining, percentUsed) {
    if (remaining < 0) {
        return "Over budget";
    }
    if (percentUsed >= 90) {
        return "Careful: you are almost at your limit";
    }
    return "On track";
}

function formatMoney(amount) {
    return CURRENCY + " " + amount.toFixed(2);
}

// ---------- Output function ----------

function showReport(name, budget, spent, remaining, percentUsed, status) {
    console.log("===== SpendWise Budget Report =====");
    console.log(`Name: ${name}`);
    console.log(`Monthly budget: ${formatMoney(budget)}`);
    console.log(`Food: ${formatMoney(foodSpent)}`);
    console.log(`Transport: ${formatMoney(transportSpent)}`);
    console.log(`Rent: ${formatMoney(rentSpent)}`);
    console.log(`Entertainment: ${formatMoney(entertainmentSpent)}`);
    console.log(`Utilities: ${formatMoney(utilitiesSpent)}`);
    console.log("-----------------------------------");
    console.log(`Total spent: ${formatMoney(spent)}`);
    console.log(`Remaining balance: ${formatMoney(remaining)}`);
    console.log(`Budget used: ${percentUsed.toFixed(1)}%`);
    console.log(`Status: ${status}`);
}

// ---------- Main program ----------

function runSpendWise() {
    userName = askForText("What is your name?", "Friend");
    monthlyBudget = askForAmount("What is your monthly budget (KSh)?");
    foodSpent = askForAmount("How much have you spent on Food (KSh)?");
    transportSpent = askForAmount("How much have you spent on Transport (KSh)?");
    rentSpent = askForAmount("How much have you spent on Rent (KSh)?");
    entertainmentSpent = askForAmount("How much have you spent on Entertainment (KSh)?");
    utilitiesSpent = askForAmount("How much have you spent on Utilities (KSh)?");

    const totalSpent = calculateTotalSpent(foodSpent, transportSpent, rentSpent, entertainmentSpent, utilitiesSpent);
    const remaining = calculateRemaining(monthlyBudget, totalSpent);
    const percentUsed = calculatePercentUsed(monthlyBudget, totalSpent);
    const status = getBudgetStatus(remaining, percentUsed);

    showReport(userName, monthlyBudget, totalSpent, remaining, percentUsed, status);
}

// Wait for the page to finish loading, then start
window.addEventListener("load", runSpendWise);
