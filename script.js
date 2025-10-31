let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editIndex = null;

const nameInput = document.getElementById("expenseName");
const amountInput = document.getElementById("expenseAmount");
const addBtn = document.getElementById("addBtn");
const tableBody = document.querySelector("#expenseTable tbody");
const totalAmount = document.getElementById("totalAmount");
const clearAllBtn = document.getElementById("clearAll");

// Render data in table
function renderExpenses() {
  tableBody.innerHTML = "";
  let total = 0;

  expenses.forEach((exp, index) => {
    total += parseFloat(exp.amount);
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${exp.name}</td>
      <td>₹${exp.amount}</td>
      <td>
        <button onclick="editExpense(${index})">Edit</button>
        <button onclick="deleteExpense(${index})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  totalAmount.textContent = total.toFixed(2);
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Add / Save expense
addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const amount = amountInput.value.trim();

  if (!name || !amount) {
    alert("Please enter both name and amount.");
    return;
  }

  if (editIndex === null) {
    expenses.push({ name, amount });
  } else {
    expenses[editIndex] = { name, amount };
    editIndex = null;
    addBtn.textContent = "Add";
  }

  nameInput.value = "";
  amountInput.value = "";
  renderExpenses();
});

// Edit expense
function editExpense(index) {
  const exp = expenses[index];
  nameInput.value = exp.name;
  amountInput.value = exp.amount;
  editIndex = index;
  addBtn.textContent = "Save";
}

// Delete expense
function deleteExpense(index) {
  if (confirm("Are you sure you want to delete this expense?")) {
    expenses.splice(index, 1);
    renderExpenses();
  }
}

// Clear all
clearAllBtn.addEventListener("click", () => {
  if (confirm("Clear all expenses?")) {
    expenses = [];
    localStorage.removeItem("expenses");
    renderExpenses();
  }
});

// Initial load
renderExpenses();
