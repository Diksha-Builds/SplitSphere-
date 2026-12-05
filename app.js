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