export function renderExpenses(expenses) {
  const expensesList = document.getElementById("expense-list");
  expensesList.innerHTML = "";
  expenses.forEach((expense) => {
    expensesList.insertAdjacentHTML(
      "beforeend",
      `
        <ul class="expense-item">
            <li class="date">${expense.date}</li>
            <li>
                <ul>
                    <li class="category">${expense.category}</li>
                    <li class="description">${expense.description}</li>
                </ul>
                <ul class="amount-btn">
                <li class="amount">${expense.amount.toLocaleString()}</li>
                <li class="btn">
                    <button class="btn-delete" data-id="${expense.id}">삭제</button
                    ><button class="btn-toggle" data-id="${expense.id}">수정</button>
                </li>
                </ul>
            </li>
        </ul>
      `,
    );
  });
}
