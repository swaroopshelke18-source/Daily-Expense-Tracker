let expenses = [];

function addExpense() {
  const date = document.getElementById("date").value;
  const category = document.getElementById("category").value;
  const amount = document.getElementById("amount").value;

  if (date === "" || category === "" || amount === "") {
    alert("Please fill all fields");
    return;
  }

  const expense = {
    date: date,
    category: category,
    amount: Number(amount)
  };

  expenses.push(expense);

  let total = 0;
  for (let i = 0; i < expenses.length; i++) {
    total += expenses[i].amount;
  }
  document.getElementById("total").innerText = total;

  const table = document.getElementById("expenseTable");
  table.innerHTML = "";

  for (let i = 0; i < expenses.length; i++) {
    table.innerHTML += `
      <tr>
        <td>${expenses[i].date}</td>
        <td>${expenses[i].category}</td>
        <td>${expenses[i].amount}</td>
      </tr>
    `;
  }
}

