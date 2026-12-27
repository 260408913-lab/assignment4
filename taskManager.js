export class Task {
  constructor(id, title, completed = false) {
    Object.defineProperty(this, "id", {
      value: id,
      writable: false,
      enumerable: true,
      configurable: false,
    });

    this.title = title;
    this.completed = Boolean(completed);
  }

  toggle() {
    return new Task(this.id, this.title, !this.completed);
  }
}

export class TaskManager {
  constructor(tasks = []) {
    this.tasks = tasks.map((t) =>
      t instanceof Task ? t : new Task(t.id, t.title, t.completed)
    );
  }

  setTasks(tasks) {
    const nextTasks = tasks.map((t) =>
      t instanceof Task ? t : new Task(t.id, t.title, t.completed)
    );
    return new TaskManager(nextTasks);
  }

  addTask(task) {
    const instance =
      task instanceof Task ? task : new Task(task.id, task.title, task.completed);
    return new TaskManager([...this.tasks, instance]);
  }

  removeTask(taskId) {
    return new TaskManager(this.tasks.filter((task) => task.id !== taskId));
  }

  toggleTask(taskId) {
    return new TaskManager(
      this.tasks.map((task) => (task.id === taskId ? task.toggle() : task))
    );
  }
}