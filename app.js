// SplitSphere Dashboard
let expenses = [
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
let monthlyBudget = 20000;

console.log("SplitSphere dashboard initialized");

function displayExpenses() {

    const table = document.getElementById("expenseTable");

    table.innerHTML = "";

    expenses.forEach(expense => {

        const row = document.createElement("tr");

        const values = [
            expense.description,
            expense.paidBy,
            `₹${expense.amount}`,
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
function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.style.display = "block";

    setTimeout(() => {

        toast.style.display = "none";

    }, 2500);

}
function addActivity(message) {

    const activityList = document.getElementById("activityList");

    const item = document.createElement("li");

    item.textContent = message;

    activityList.prepend(item);

}
const modal = document.getElementById("expenseModal");

document.getElementById("addExpenseBtn").addEventListener("click", () => {

    modal.style.display = "flex";

});

document.getElementById("closeModal").addEventListener("click", () => {

    modal.style.display = "none";

});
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

    if (!description || !Number.isFinite(amount) || amount <= 0 || !date) {

        showToast("Please enter valid expense details.");

        return;

    }

    expenses.push({
        description,
        paidBy,
        amount,
        date
    });

    displayExpenses();

    updateDashboard();

    addActivity(`${description} expense was added.`);

    modal.style.display = "none";

    event.target.reset();

    showToast("Expense added successfully!");

});
document.getElementById("expenseSearch").addEventListener("input", event => {

    const searchValue = event.target.value.toLowerCase();

    const filteredExpenses = expenses.filter(expense => {

        return expense.description.toLowerCase().includes(searchValue);

    });

    const table = document.getElementById("expenseTable");

    table.innerHTML = "";

    filteredExpenses.forEach(expense => {

        const row = document.createElement("tr");

        [
            expense.description,
            expense.paidBy,
            `₹${expense.amount}`,
            expense.date
        ].forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        table.appendChild(row);

    });

});
document.getElementById("editBudgetBtn").addEventListener("click", () => {

    const newBudget = Number(
        prompt("Enter your monthly budget:", monthlyBudget)
    );

    if (Number.isFinite(newBudget) && newBudget > 0) {

        monthlyBudget = newBudget;

        updateDashboard();

        addActivity("Monthly budget updated.");

        showToast("Budget updated successfully!");

    }

});
displayExpenses();

updateDashboard();