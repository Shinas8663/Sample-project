const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const clearButton = document.getElementById("clear-button");

function updateEmptyMessage() {
  emptyMessage.hidden = list.children.length > 0;
}

function addTask(taskText) {
  const item = document.createElement("li");
  const label = document.createElement("span");
  const completeButton = document.createElement("button");
  const deleteButton = document.createElement("button");

  label.textContent = taskText;
  completeButton.textContent = "Done";
  completeButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.type = "button";

  completeButton.addEventListener("click", () => {
    item.classList.toggle("done");
  });

  deleteButton.addEventListener("click", () => {
    item.remove();
    updateEmptyMessage();
  });

  item.append(label, completeButton, deleteButton);
  list.appendChild(item);
  updateEmptyMessage();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const taskText = input.value.trim();

  if (taskText) {
    addTask(taskText);
    input.value = "";
    input.focus();
  }
});

clearButton.addEventListener("click", () => {
  list.replaceChildren();
  updateEmptyMessage();
});

updateEmptyMessage();
