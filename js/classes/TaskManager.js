import { PersonalTask, OfficeTask } from "./Task.js";
import { saveTasks, loadTasks } from "../modules/storage.js";
import { logInfo } from "../modules/logger.js";

export class TaskManager {
  constructor() {
    this.tasks = loadTasks() || [];
  }

  addTask(title, priority, dueDate, type) {
    const task = type === "office"
      ? new OfficeTask(title, priority, dueDate)
      : new PersonalTask(title, priority, dueDate);

    this.tasks.push(task);
    this.save();
    logInfo(`Task added: ${title}`);
    return task;
  }

  editTask(id, updates) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return null;
    Object.assign(task, updates);
    this.save();
    return task;
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.save();
  }

  toggleComplete(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.save();
    }
  }

  // Session 7: Deep copy demo using structuredClone
  duplicateTask(id) {
    const original = this.tasks.find(t => t.id === id);
    if (!original) return null;
    const clone = structuredClone(original);
    clone.id = `task_${Date.now()}_dup`;
    clone.title = `${clone.title} (copy)`;
    this.tasks.push(clone);
    this.save();
    return clone;
  }

  getFiltered({ search = "", status = "all", priority = "all" } = {}) {
    return this.tasks.filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        status === "all" ||
        (status === "completed" && t.completed) ||
        (status === "active" && !t.completed);
      const matchesPriority = priority === "all" || t.priority === priority;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }

  getStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(t => t.completed).length;
    return { total, completed, active: total - completed };
  }

  importTasks(newTasks) {
    this.tasks = newTasks;
    this.save();
  }

  save() {
    saveTasks(this.tasks);
  }
}
