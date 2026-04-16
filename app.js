const STORAGE_KEY = "simple-task-app-items";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (_) {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render(tasks) {
  list.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.done ? " done" : ""}`;

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const toggleButton = document.createElement("button");
    toggleButton.type = "button";
    toggleButton.textContent = task.done ? "Undo" : "Done";
    toggleButton.addEventListener("click", () => {
      task.done = !task.done;
      saveTasks(tasks);
      render(tasks);
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Delete";
    removeButton.addEventListener("click", () => {
      const next = tasks.filter((t) => t.id !== task.id);
      saveTasks(next);
      render(next);
    });

    actions.append(toggleButton, removeButton);
    item.append(text, actions);
    list.append(item);
  });
}

const tasks = loadTasks();
render(tasks);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    return;
  }

  tasks.unshift({
    id: Date.now(),
    text,
    done: false,
  });

  saveTasks(tasks);
  render(tasks);
  form.reset();
  input.focus();
});
