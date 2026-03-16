import { getExpenses, deleteExpense, toggleExpense } from "./api.js";
import { renderExpenses } from "./render/list.js";

const form = document.getElementById("expense-form");
const expensesList = document.getElementById("expense-list");

const dateInput = document.getElementById("date");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const categorySelect = document.getElementById("category");

let editingId = null; // 수정 중인 id 저장

async function init() {
  const expense = await getExpenses(); // 저장
  console.log(expense);
  renderExpenses(expense);
}

expensesList.addEventListener("click", async (e) => {
  if (e.target.classList.contains("btn-delete")) {
    const id = e.target.dataset.id;
    deleteExpense(id); // 삭제
  }

  if (e.target.classList.contains("btn-toggle")) {
    const item = e.target.closest(".expense-item");

    const date = item.querySelector(".date").textContent;
    const description = item.querySelector(".description").textContent;
    const category = item.querySelector(".category").textContent;
    const amount = item.querySelector(".amount").textContent.replace(",", "");

    // 폼에 기존 데이터 채우기
    dateInput.value = date;
    descriptionInput.value = description;
    categorySelect.value = category;
    amountInput.value = amount;

    // 수정할 id 저장
    editingId = e.target.dataset.id;
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    date: dateInput.value,
    description: descriptionInput.value,
    amount: Number(amountInput.value),
    category: categorySelect.value,
  };

  if (editingId) {
    // 수정
    await toggleExpense(data, editingId);
    editingId = null;
  } else {
    // 추가
    await createExpense(data);
  }

  form.reset();
  init();
});

init();
