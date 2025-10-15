
const ToDoList = {
  tasks: [],

  addTask: function (title, priority) {
    const id = this.tasks.length ? this.tasks[this.tasks.length - 1].id + 1 : 1;
    this.tasks.push({ title, id, priority });
  },

  removeTask: function (id) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  },

  updateTask: function (id, updates) {
    const task = this.tasks.find(task => task.id === id);
    if (task) {
      if (updates.title !== undefined) task.title = updates.title;
      if (updates.priority !== undefined) task.priority = updates.priority;
    }
  },

  sortByPriority() {
    this.tasks.sort((a, b) => a.priority - b.priority);
  }
};

// Пример использования:
ToDoList.addTask('Помыть посуду', 1);
ToDoList.addTask('Вынести мусор', 3);
ToDoList.addTask('Позаниматься', 2);

console.log(ToDoList.tasks);

ToDoList.updateTask(2, { title: 'Вынести мусор на улицу', priority: 1 });
console.log(ToDoList.tasks);

ToDoList.removeTask(1);
console.log(ToDoList.tasks);

ToDoList.sortByPriority();
console.log(ToDoList.tasks);

