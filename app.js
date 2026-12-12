
// ==========================================
// SplitSphere Dashboard
// ==========================================

// Flatmates in the current prototype
const flatmates = ["Diksha", "Alisha"];

const CURRENT_USER = "Diksha";

// Local storage keys
const EXPENSES_KEY = "splitSphereExpenses";
const BUDGET_KEY = "splitSphereMonthlyBudget";

// Initial sample expenses
const sampleExpenses = [
    {
        description: "Groceries",
        paidBy: "Diksha",
        amount: 2500,
        date: "2026-12-01"
    },
    {
        description: "Electricity Bill",
        paidBy: "Alisha",
        amount: 1800,
        date: "2026-12-02"
    }
];

// Load expenses from localStorage
function loadExpenses() {
    try {
        const savedExpenses = localStorage.getItem(EXPENSES_KEY);

        if (savedExpenses === null) {
            return sampleExpenses;
        }

        const parsedExpenses = JSON.parse(savedExpenses);

        if (!Array.isArray(parsedExpenses)) {
            return sampleExpenses;
        }

        return parsedExpenses.filter(expense =>
            expense &&
            typeof expense.description === "string" &&
            flatmates.includes(expense.paidBy) &&
            Number.isFinite(Number(expense.amount)) &&
            Number(expense.amount) > 0 &&
            typeof expense.date === "string"
        );

    } catch (error) {
        console.error("Unable to load expenses:", error);
        return sampleExpenses;
    }
}

let expenses = loadExpenses();

let monthlyBudget = Number(
    localStorage.getItem(BUDGET_KEY)
) || 20000;

// Save expenses
function saveExpenses() {
    localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
}

// Get current month in YYYY-MM format
function getCurrentMonth() {
    const today = new Date();

    return `${today.getFullYear()}-${String(
        today.getMonth() + 1
    ).padStart(2, "0")}`;
}

// Format currency
function formatCurrency(amount) {
    return "₹" + amount.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// ==========================================
// Display Expenses
// ==========================================

function displayExpenses(expenseList = expenses) {

    const table = document.getElementById("expenseTable");

    table.innerHTML = "";

    if (expenseList.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.textContent = "No expenses found.";

        row.appendChild(cell);
        table.appendChild(row);

        return;
    }

    expenseList.forEach(expense => {

        const row = document.createElement("tr");

        const values = [
            expense.description,
            expense.paidBy,
            formatCurrency(Number(expense.amount)),
            expense.date
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        table.appendChild(row);

    });
}

// ==========================================
// Dashboard Calculations
// ==========================================

function updateDashboard() {

    // Total expenses
    const totalExpenses = expenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    // Equal splitting between two flatmates
    const yourShare = totalExpenses / flatmates.length;

    // Calculate how much Diksha has paid
    const paidByDiksha = expenses
        .filter(expense => expense.paidBy === CURRENT_USER)
        .reduce((total, expense) => total + Number(expense.amount), 0);

    // Calculate settlement balance
    const settlementBalance = paidByDiksha - yourShare;

    // Pending amount, regardless of who owes whom
    const pendingAmount = Math.abs(settlementBalance);

    // Update overview cards
    document.getElementById("totalExpenses").textContent =
        formatCurrency(totalExpenses);

    document.getElementById("yourShare").textContent =
        formatCurrency(yourShare);

    document.getElementById("pendingSettlements").textContent =
        formatCurrency(pendingAmount);

    document.getElementById("monthlyBudget").textContent =
        formatCurrency(monthlyBudget);

    // Calculate current month's expenses
    const currentMonthExpenses = expenses
        .filter(expense => expense.date.startsWith(getCurrentMonth()))
        .reduce((total, expense) => total + Number(expense.amount), 0);

    // Update budget information
    document.getElementById("budgetText").textContent =
        `${formatCurrency(currentMonthExpenses)} / ${formatCurrency(monthlyBudget)}`;

    const percentage = (currentMonthExpenses / monthlyBudget) * 100;

    const progress = document.getElementById("budgetProgress");

    progress.style.width = `${Math.min(percentage, 100)}%`;

    const budgetStatus = document.getElementById("budgetStatus");

    if (currentMonthExpenses > monthlyBudget) {

        budgetStatus.textContent = "You have exceeded your monthly budget!";

    } else if (currentMonthExpenses === monthlyBudget) {

        budgetStatus.textContent = "You have reached your monthly budget.";

    } else {

        budgetStatus.textContent = "Budget is within the limit.";

    }

    // Keep the expense list updated
    displayExpenses();
}

// ==========================================
// Toast Notifications
// ==========================================

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 2500);

}

// ==========================================
// Activity History
// ==========================================

function addActivity(message) {

    const activityList = document.getElementById("activityList");

    const item = document.createElement("li");

    item.textContent = message;

    activityList.prepend(item);

}

// ==========================================
// Expense Modal
// ==========================================

const modal = document.getElementById("expenseModal");

document.getElementById("addExpenseBtn").addEventListener("click", () => {

    modal.style.display = "flex";

});

document.getElementById("closeModal").addEventListener("click", () => {

    modal.style.display = "none";

});

// Close modal when clicking outside it
modal.addEventListener("click", event => {

    if (event.target === modal) {
        modal.style.display = "none";
    }

});

// Close modal with Escape key
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        modal.style.display = "none";
    }

});

// ==========================================
// Add New Expense
// ==========================================

document.getElementById("expenseForm").addEventListener("submit", event => {

    event.preventDefault();

    const description =
        document.getElementById("description").value.trim();

    const paidBy =
        document.getElementById("paidBy").value;

    const amount =
        Number(document.getElementById("amount").value);

    const date =
        document.getElementById("expenseDate").value;

    if (!description || !flatmates.includes(paidBy) ||
        !Number.isFinite(amount) || amount <= 0 || !date) {

        showToast("Please enter valid expense details.");
        return;

    }

    const newExpense = {
        description,
        paidBy,
        amount,
        date
    };

    expenses.push(newExpense);

    saveExpenses();

    updateDashboard();

    addActivity(`${description} expense was added.`);

    modal.style.display = "none";

    event.target.reset();

    showToast("Expense added successfully!");

});

// ==========================================
// Search Expenses
// ==========================================

document.getElementById("expenseSearch").addEventListener("input", event => {

    const searchValue = event.target.value.toLowerCase().trim();

    const filteredExpenses = expenses.filter(expense => {

        return (
            expense.description.toLowerCase().includes(searchValue) ||
            expense.paidBy.toLowerCase().includes(searchValue)
        );

    });

    displayExpenses(filteredExpenses);

});

// ==========================================
// Edit Monthly Budget
// ==========================================

document.getElementById("editBudgetBtn").addEventListener("click", () => {

    const input = prompt(
        "Enter your monthly budget:",
        monthlyBudget
    );

    if (input === null || input.trim() === "") {
        return;
    }

    const newBudget = Number(input);

    if (!Number.isFinite(newBudget) || newBudget <= 0) {

        showToast("Please enter a valid budget.");
        return;

    }

    monthlyBudget = newBudget;

    localStorage.setItem(BUDGET_KEY, monthlyBudget);

    updateDashboard();

    addActivity("Monthly budget updated.");

    showToast("Budget updated successfully!");

});

// ==========================================
// Invite Flatmate (Placeholder)
// ==========================================

document.getElementById("inviteBtn").addEventListener("click", () => {

    showToast("Flatmate invitations will be implemented later.");

});

// ==========================================
// Initialize Dashboard
// ==========================================

displayExpenses();

updateDashboard();

console.log("SplitSphere dashboard initialized successfully.");
