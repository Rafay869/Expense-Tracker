// 1. DOM Elements ko select karna
const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('total-income');
const expenseEl = document.getElementById('total-expense');
const form = document.getElementById('transaction-form');
const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const categoryInput = document.getElementById('category');
const filterSelect = document.getElementById('filter-category');
const listEl = document.getElementById('transaction-list');

// 2. LocalStorage se purana data load karna (agar mojood hai to)
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// 3. Data ko LocalStorage mein save karne ka function
function saveToLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

// 4. Balance, Income aur Expense update karna
function updateSummary() {
  const income = transactions
    .filter(item => item.type === 'income')
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = transactions
    .filter(item => item.type === 'expense')
    .reduce((acc, item) => acc + item.amount, 0);

  const totalBalance = income - expense;

  balanceEl.textContent = `PKR ${totalBalance}`;
  incomeEl.textContent = `+PKR ${income}`;
  expenseEl.textContent = `-PKR ${expense}`;
}

// 5. Screen par list render karna (Filter ke sath)
function renderTransactions() {
  const selectedCategory = filterSelect.value;
  listEl.innerHTML = '';

  const filtered = selectedCategory === 'all'
    ? transactions
    : transactions.filter(item => item.category === selectedCategory);

  filtered.forEach(item => {
    const li = document.createElement('li');
    li.classList.add('transaction-item', item.type);

    const sign = item.type === 'income' ? '+' : '-';

    li.innerHTML = `
      <div class="item-info">
        <strong>${item.title}</strong>
        <small>${item.category}</small>
      </div>
      <div>
        <span>${sign}PKR ${item.amount}</span>
        <button class="delete-btn" onclick="deleteTransaction(${item.id})">X</button>
      </div>
    `;

    listEl.appendChild(li);
  });
}

// 6. Nayi entry add karna
form.addEventListener('submit', (e) => {
  e.preventDefault(); // Page reload hone se rokna

  const newTransaction = {
    id: Date.now(), // Unique ID ke liye current timestamp
    title: titleInput.value.trim(),
    amount: Number(amountInput.value),
    type: typeInput.value,
    category: categoryInput.value
  };

  transactions.push(newTransaction);
  saveToLocalStorage();
  updateSummary();
  renderTransactions();

  form.reset(); // Form inputs khali karna
});

// 7. Entry delete karna
function deleteTransaction(id) {
  transactions = transactions.filter(item => item.id !== id);
  saveToLocalStorage();
  updateSummary();
  renderTransactions();
}

// 8. Category filter change hone par list dubara render karna
filterSelect.addEventListener('change', renderTransactions);

// App start hone par initial render
updateSummary();
renderTransactions();