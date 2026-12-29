
console.log("Personal Financial Dashboard Loaded!");

const balance = 50000;
const income = 65000;
const expenses = 15000;

console.log("Total Balance:", balance);
console.log("Total Income:", income);
console.log("Total Expenses:", expenses);

console.log("Calculated Balance:", income - expenses);


// Get HTML Elements

const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");

const transactionList = document.getElementById("transactionList");

const totalBalance = document.getElementById("totalBalance");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");


// Store Transactions
// Load transactions from LocalStorage

let transactions = [];

try {
    const savedTransactions = localStorage.getItem("transactions");

    transactions = savedTransactions
        ? JSON.parse(savedTransactions)
        : [];

    if (!Array.isArray(transactions)) {
        transactions = [];
    }

} catch (error) {
    console.error("Unable to load transactions:", error);
    transactions = [];
}
// Save transactions to LocalStorage

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


// Add Transaction

transactionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: new Date().toLocaleDateString("en-IN")
    };


    transactions.push(transaction);

// Save data
saveTransactions();

// Update dashboard
updateDashboard();

    updateDashboard();

    transactionForm.reset();

});


// Update Dashboard

function updateDashboard() {

    let income = 0;
    let expense = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

    });

    const balance = income - expense;

    totalIncome.textContent = formatCurrency(income);
    totalExpense.textContent = formatCurrency(expense);
    totalBalance.textContent = formatCurrency(balance);

    displayTransactions();

}


// Format Currency

function formatCurrency(amount) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(amount);

}


// Display Transactions

function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {

        transactionList.innerHTML =
            '<p class="empty-message">No transactions yet.</p>';

        return;
    }

    transactions.slice().reverse().forEach(function(transaction) {

        const item = document.createElement("div");
        item.className = "transaction-item";

        const info = document.createElement("div");
        info.className = "transaction-info";

        const name = document.createElement("strong");
        name.textContent = transaction.description;

        const details = document.createElement("small");
        details.textContent =
            transaction.category + " • " + transaction.date;

        info.append(name, details);

        const actions = document.createElement("div");
        actions.className = "transaction-actions";

        const amount = document.createElement("strong");

        amount.className =
            transaction.type === "income" ? "positive" : "negative";

        amount.textContent =
            (transaction.type === "income" ? "+ " : "- ") +
            formatCurrency(transaction.amount);

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            deleteTransaction(transaction.id);

        });

        actions.append(amount, deleteButton);

        item.append(info, actions);

        transactionList.appendChild(item);

    });

}


// Delete Transaction
// Delete Transaction

function deleteTransaction(id) {

    transactions = transactions.filter(function(transaction) {

        return transaction.id !== id;

    });

    // Save updated transactions
    saveTransactions();

    // Refresh dashboard
    updateDashboard();

}



// Initial Dashboard

updateDashboard();
