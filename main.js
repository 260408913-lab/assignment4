import { fetchTasks } from "./api.js";
import { Task, TaskManager } from "./taskManager.js";

const loadTasksBtn = document.getElementById("loadTasksBtn");
const statusMessage = document.getElementById("statusMessage");
const taskList = document.getElementById("taskList");

let manager = new TaskManager();

function renderTasks() {
  taskList.replaceChildren();

  manager.tasks.forEach((task) => {
    const row = document.createElement("div");
    row.className = task.completed ? "task completed" : "task";

    const titleEl = document.createElement("span");
    titleEl.className = "task-title";
    titleEl.textContent = task.title;

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.textContent = "Toggle";
    toggleBtn.addEventListener("click", () => {
      manager = manager.toggleTask(task.id);
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      manager = manager.removeTask(task.id);
      renderTasks();
    });

    row.appendChild(titleEl);
    row.appendChild(toggleBtn);
    row.appendChild(deleteBtn);
    taskList.appendChild(row);
  });
}

async function handleLoadTasks() {
  statusMessage.textContent = "Loading tasks...";

  try {
    const rawTasks = await fetchTasks();
    const parsedTasks = JSON.parse(JSON.stringify(rawTasks));
    const taskInstances = parsedTasks.map(
      (item) => new Task(item.id, item.title, item.completed)
    );

    manager = manager.setTasks(taskInstances);
    statusMessage.textContent = "";
    renderTasks();
  } catch (error) {
    statusMessage.textContent = `Failed to load tasks: ${error.message}`;
  }
}

loadTasksBtn.addEventListener("click", handleLoadTasks);