
// ========================================
// EXPENSE TRACKER - JAVASCRIPT
// ========================================


// 1. GET HTML ELEMENTS

const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expensesElement = document.getElementById("expenses");

const transactionList = document.getElementById("transactionList");
const filterType = document.getElementById("filterType");
const todayDate = document.getElementById("todayDate");


// 2. SET TODAY'S DATE

const today = new Date();

dateInput.value = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

todayDate.textContent = today.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
});


// 3. LOAD DATA FROM LOCAL STORAGE

let transactions = [];

try {
    const savedTransactions = JSON.parse(
        localStorage.getItem("expenseTransactions")
    );

    if (Array.isArray(savedTransactions)) {
        transactions = savedTransactions.filter(item =>
            item &&
            typeof item.id === "string" &&
            typeof item.description === "string" &&
            Number.isFinite(Number(item.amount)) &&
            Number(item.amount) > 0 &&
            ["income", "expense"].includes(item.type)
        );
    }
} catch (error) {
    console.error("Could not load saved transactions:", error);
}


// 4. SAVE DATA TO LOCAL STORAGE

const saveTransactions = () => {
    localStorage.setItem(
        "expenseTransactions",
        JSON.stringify(transactions)
    );
};


// 5. FORMAT AMOUNT IN INDIAN RUPEES

const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
};


// 6. CALCULATE TOTAL INCOME

const calculateIncome = () => {
    return transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + Number(item.amount), 0);
};


// 7. CALCULATE TOTAL EXPENSES

const calculateExpenses = () => {
    return transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + Number(item.amount), 0);
};


// 8. UPDATE DASHBOARD

const updateDashboard = () => {

    const totalIncome = calculateIncome();
    const totalExpenses = calculateExpenses();

    const totalBalance = totalIncome - totalExpenses;

    balanceElement.textContent = formatCurrency(totalBalance);

    incomeElement.textContent = formatCurrency(totalIncome);

    expensesElement.textContent = formatCurrency(totalExpenses);
};


// 9. DISPLAY TRANSACTIONS

const displayTransactions = () => {

    transactionList.replaceChildren();

    const selectedFilter = filterType.value;

    const filteredTransactions = transactions.filter(item => {
        return selectedFilter === "all" ||
            item.type === selectedFilter;
    });

    // Show message if there are no transactions

    if (filteredTransactions.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";

        emptyMessage.textContent =
            "No transactions found. Add your first transaction!";

        transactionList.appendChild(emptyMessage);

        return;
    }

    // Display each transaction

    filteredTransactions.forEach(item => {

        const transactionItem = document.createElement("div");

        transactionItem.className = "transaction-item";

        const transactionInfo = document.createElement("div");

        transactionInfo.className = "transaction-info";

        const title = document.createElement("h3");

        title.textContent = item.description;

        const details = document.createElement("p");

        details.textContent =
            `${item.category} • ${item.date}`;

        transactionInfo.append(title, details);

        const transactionRight = document.createElement("div");

        transactionRight.className = "transaction-right";

        const amount = document.createElement("span");

        amount.className = `transaction-amount ${item.type}`;

        const sign = item.type === "income" ? "+" : "-";

        amount.textContent =
            `${sign} ${formatCurrency(Number(item.amount))}`;

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-button";

        deleteButton.textContent = "Delete";

        deleteButton.type = "button";

        deleteButton.setAttribute(
            "aria-label",
            `Delete ${item.description}`
        );

        deleteButton.addEventListener("click", () => {
            deleteTransaction(item.id);
        });

        transactionRight.append(amount, deleteButton);

        transactionItem.append(
            transactionInfo,
            transactionRight
        );

        transactionList.appendChild(transactionItem);

    });

};


// 10. ADD NEW TRANSACTION

transactionForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const description = descriptionInput.value.trim();

    const amount = Number(amountInput.value);

    const type = typeInput.value;

    const category = categoryInput.value;

    const date = dateInput.value;

    // Validate form data

    if (
        !description ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        !date ||
        !["income", "expense"].includes(type)
    ) {
        alert("Please enter valid transaction details.");
        return;
    }

    // Create transaction object

    const newTransaction = {

        id: crypto.randomUUID(),

        description: description,

        amount: amount,

        type: type,

        category: category,

        date: date

    };

    // Add transaction to array

    transactions.unshift(newTransaction);

    // Save and update dashboard

    saveTransactions();

    updateDashboard();

    displayTransactions();

    // Reset form

    transactionForm.reset();

    // Set today's date again

    dateInput.value = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

});


// 11. DELETE TRANSACTION

const deleteTransaction = (id) => {

    const confirmed = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmed) {
        return;
    }

    transactions = transactions.filter(item => item.id !== id);

    saveTransactions();

    updateDashboard();

    displayTransactions();

};


// 12. FILTER TRANSACTIONS

filterType.addEventListener("change", () => {

    displayTransactions();

});


// 13. INITIALIZE APPLICATION

const initializeApp = () => {

    updateDashboard();

    displayTransactions();

};

initializeApp();
