const renderTotalAmount = (expense) => {
  const totalElement = document.getElementById("total-amount");
  const total = expense.reduce((acc, cur) => acc + cur.amount, 0);
};
