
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

const newTask = {
  tasks: [{ 
    id: 1, 
    name: 'тест', 
    description: 'описание',
    order: 0
    }]
};

// Приводим к нужному виду для совместимости с ToDoList (title, id, priority)
newTask.tasks = newTask.tasks.map(task => ({
  id: task.id,
  title: task.name,
  priority: task.order
}));

// 1. Добавим задачу
ToDoList.addTask.call(newTask, 'Новое задание', 2);

// 2. Обновим первую задачу
ToDoList.updateTask.call(newTask, 1, { title: 'Исправленный тест', priority: 3 });

// 3. Удалим вторую задачу (id:2)
ToDoList.removeTask.call(newTask, 2);

// 4. Отсортируем задачи по приоритету
ToDoList.sortByPriority.call(newTask);

// Проверим итоговый массив
console.log(newTask.tasks);