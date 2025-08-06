// script.js
const taskList = document.getElementById("taskList");

function addTask() {
  const name = document.getElementById("taskName").value;
  const time = document.getElementById("taskTime").value;

  if (name.trim() === "" || time === "") {
    alert("Please enter both task and time!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <strong>${name}</strong> <br />
    <small>${new Date(time).toLocaleString()}</small>
    <div class="actions">
      <button onclick="toggleComplete(this)">✅</button>
      <button onclick="editTask(this)">✏️</button>
      <button onclick="deleteTask(this)">🗑️</button>
    </div>
  `;
  taskList.appendChild(li);

  document.getElementById("taskName").value = "";
  document.getElementById("taskTime").value = "";
}

function toggleComplete(button) {
  const li = button.closest("li");
  li.classList.toggle("completed");
}

function editTask(button) {
  const li = button.closest("li");
  const name = prompt("Edit task name:", li.querySelector("strong").innerText);
  if (name) {
    li.querySelector("strong").innerText = name;
  }
}

function deleteTask(button) {
  const li = button.closest("li");
  taskList.removeChild(li);
}
