// Session 6: Prototypes, Classes, Inheritance
// Session 2: Closures used for private ID generation

// Private ID generator using a closure - keeps `count` hidden from outside code
const generateId = (() => {
  let count = 0;
  return () => `task_${Date.now()}_${count++}`;
})();

export class Task {
  constructor(title, priority = "medium", dueDate = null) {
    this.id = generateId();
    this.title = title;
    this.priority = priority;
    this.dueDate = dueDate;
    this.completed = false;
    this.createdAt = new Date().toISOString();
  }

  toggleComplete() {
    this.completed = !this.completed;
  }

  // Session 7: Iterators - allow spreading task info as [key, value] pairs
  *[Symbol.iterator]() {
    yield ["title", this.title];
    yield ["priority", this.priority];
    yield ["dueDate", this.dueDate];
    yield ["completed", this.completed];
  }
}

// Inheritance example: PersonalTask and OfficeTask extend Task
export class PersonalTask extends Task {
  constructor(title, priority, dueDate) {
    super(title, priority, dueDate);
    this.type = "personal";
  }
}

export class OfficeTask extends Task {
  constructor(title, priority, dueDate) {
    super(title, priority, dueDate);
    this.type = "office";
  }
}
