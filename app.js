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