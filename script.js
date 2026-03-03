let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let balance = JSON.parse(localStorage.getItem("balance")) || 0;

function saveData() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("balance", balance);
}

function addTask() {
  const input = document.getElementById("taskInput");
  if(input.value === "") return;

  tasks.push({text: input.value, done: false});
  input.value = "";
  renderTasks();
  saveData();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    li.onclick = () => toggleTask(index);
    list.appendChild(li);
  });
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
  saveData();
}

function addIncome() {
  const income = parseFloat(document.getElementById("income").value);
  balance += income;
  updateBalance();
}

function addExpense() {
  const expense = parseFloat(document.getElementById("expense").value);
  balance -= expense;
  updateBalance();
}

function updateBalance() {
  document.getElementById("balance").textContent = balance.toFixed(2);
  saveData();
}

renderTasks();
updateBalance();