export function renderTasks(tasks, listElement, { onToggle, onDelete, onEdit, onDuplicate }) {
  listElement.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = `task-item priority-${task.priority} ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
      <div>
        <input type="checkbox" ${task.completed ? "checked" : ""} class="toggle-checkbox">
        <span class="title">${task.title}</span>
        <small>(${task.type || "personal"} | ${task.priority}${task.dueDate ? " | due " + task.dueDate : ""})</small>
      </div>
      <div class="actions">
        <button class="edit-btn">Edit</button>
        <button class="dup-btn">Duplicate</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    li.querySelector(".toggle-checkbox").addEventListener("change", () => onToggle(task.id));
    li.querySelector(".delete-btn").addEventListener("click", () => onDelete(task.id));
    li.querySelector(".edit-btn").addEventListener("click", () => onEdit(task));
    li.querySelector(".dup-btn").addEventListener("click", () => onDuplicate(task.id));

    listElement.appendChild(li);
  });
}

export function renderStats(stats, els) {
  els.total.textContent = stats.total;
  els.completed.textContent = stats.completed;
  els.active.textContent = stats.active;
}

export function toggleLoading(el, show) {
  el.classList.toggle("hidden", !show);
}
