const BASE_URL = "http://localhost:4000/expenses";

export async function getExpenses() {
  const response = await fetch(BASE_URL);
  const expenses = await response.json();
  return expenses;
}

export async function createExpense(expenses) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expenses),
  });

  return response.json();
}

export async function toggleExpense(updatedata, id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedata),
  });

  return response.json();
}

export async function deleteExpense(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  return response;
}
