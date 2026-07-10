import { TaskManager } from "./classes/TaskManager.js";
import { renderTasks, renderStats, toggleLoading } from "./modules/ui.js";
import { debounce } from "./modules/debounce.js";
import { throttle } from "./modules/throttle.js";
import { isValidTitle, isValidJSON } from "./modules/validator.js";
import { fetchSampleTasks } from "./modules/api.js";
import { logError } from "./modules/logger.js";

export function initApp() {
  const manager = new TaskManager();

  // DOM references
  const taskList = document.getElementById("taskList");
  const searchInput = document.getElementById("searchInput");
  const filterStatus = document.getElementById("filterStatus");
  const filterPriority = document.getElementById("filterPriority");
  const loadingIndicator = document.getElementById("loadingIndicator");
  const statEls = {
    total: document.getElementById("statTotal"),
    completed: document.getElementById("statCompleted"),
    active: document.getElementById("statActive"),
  };

  function refresh() {
    const filters = {
      search: searchInput.value,
      status: filterStatus.value,
      priority: filterPriority.value,
    };
    const filtered = manager.getFiltered(filters);

    renderTasks(filtered, taskList, {
      onToggle: id => { manager.toggleComplete(id); refresh(); },
      onDelete: id => { manager.deleteTask(id); refresh(); },
      onDuplicate: id => { manager.duplicateTask(id); refresh(); },
      onEdit: task => {
        const newTitle = prompt("Edit title:", task.title);
        if (newTitle && isValidTitle(newTitle)) {
          manager.editTask(task.id, { title: newTitle });
          refresh();
        }
      },
    });

    renderStats(manager.getStats(), statEls);
  }

  // --- Add Task ---
  document.getElementById("addTaskBtn").addEventListener("click", () => {
    const title = document.getElementById("taskTitle").value.trim();
    const priority = document.getElementById("taskPriority").value;
    const dueDate = document.getElementById("taskDueDate").value;
    const type = document.getElementById("taskType").value;

    if (!isValidTitle(title)) {
      alert("Please enter a valid task title.");
      return;
    }

    manager.addTask(title, priority, dueDate, type);
    document.getElementById("taskTitle").value = "";
    refresh();
  });

  // --- Search (debounced) & Filters (throttled) ---
  searchInput.addEventListener("input", debounce(refresh, 300));
  filterStatus.addEventListener("change", refresh);
  filterPriority.addEventListener("change", refresh);
  window.addEventListener("scroll", throttle(() => {}, 300));

  // --- Dark Mode ---
  document.getElementById("darkModeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });

  // --- Export JSON ---
  document.getElementById("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(manager.tasks, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tasks.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  // --- Import JSON ---
  document.getElementById("importBtn").addEventListener("click", () => {
    const fileInput = document.getElementById("importFile");
    const file = fileInput.files[0];
    if (!file) {
      alert("Choose a JSON file first.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (!isValidJSON(reader.result)) {
        alert("Invalid JSON file.");
        return;
      }
      manager.importTasks(JSON.parse(reader.result));
      refresh();
    };
    reader.onerror = () => logError("Failed to read file.");
    reader.readAsText(file);
  });

  // --- Fetch Sample Tasks (async/await + Promise vs setTimeout demo) ---
  document.getElementById("fetchSampleBtn").addEventListener("click", async () => {
    toggleLoading(loadingIndicator, true);

    // Microtask vs macrotask demo (Session 4)
    setTimeout(() => console.log("setTimeout (macrotask) callback"), 0);
    Promise.resolve().then(() => console.log("Promise.resolve (microtask) callback"));

    const sampleTasks = await fetchSampleTasks();
    sampleTasks.forEach(t => manager.addTask(t.title, t.priority, t.dueDate, t.type));

    toggleLoading(loadingIndicator, false);
    refresh();
  });

  refresh();
}
