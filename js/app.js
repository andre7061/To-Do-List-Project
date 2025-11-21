//tasks - пустой массив для хранения задач
let tasks = [];

//для счетчика ID
let nextId = 1;

/// Dom
const elements = {
  todoList: document.querySelector('#taskList'),
  form: document.querySelector('.input-section'),
  clearCompletedBtn: document.querySelector('#clearCompletedBtn'),
  clearAllBtn: document.querySelector('#clearAllBtn'),
  markAllBtn: document.querySelector('#markAllBtn'),
  temlateTask: document.querySelector('#template-task'),
  label: document.querySelector('.empty-state'),
  totalCount: document.querySelector('#totalCount'),
  completedCount: document.querySelector('#completedCount'),
  clearAllBtn: document.querySelector('#clearAllBtn'),
  clearCompletedBtn: document.querySelector('#clearCompletedBtn'),
  markAllBtn: document.querySelector('#markAllBtn'),
};

elements.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(elements.form);
  addTask(formData.get('task'));
  elements.form.reset();
  console.log(tasks);
});

const addTask = (text) => {
  if (!text) {
    return;
  }
  const item = {
    id: nextId++,
    text,
    completed: false,
  };
  tasks.push(item);
  renderTasks();
};

const renderTasks = () => {
  elements.todoList.innerHTML = '';
  if (tasks.length === 0) {
    elements.todoList.innerHTML = `
    <li class="task-item empty-state">
       <div class="empty-content">
           <div class="empty-icon">📝</div>
           <h3>Пока нет задач</h3>
           <p>Добавьте первую задачу выше</p>
         </div>
     </li>
    `;
  }
  tasks.forEach((task) => {
    const card = elements.temlateTask.content.cloneNode(true).firstElementChild;
    const title = card.querySelector('.task-text');
    title.textContent = task.text;
    const check = card.querySelector('.complete-checkbox');
    check.checked = task.completed;

    check.addEventListener('click', (e) => {
      task.completed = e.target.checked;
      check.closest('.card').classList.toggle('completed');
      updateStats();
    });
    card.querySelector('.delete-btn').addEventListener('click', (e) => {
      tasks = tasks.filter((item) => item.id !== task.id);
      renderTasks();
    });
    card.querySelector('.edit-btn').addEventListener('click', () => {
      title.innerHTML = '';
      const input = document.createElement('input');
      input.classList.add('task-input');
      input.value = task.text;
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          task.text = input.value;
          renderTasks();
        }
      });
      input.addEventListener('blur', (e) => {
        task.text = input.value;
        renderTasks();
      });
      title.replaceWith(input);
    });
    elements.todoList.append(card);
  });
  updateStats();
};

const updateStats = () => {
  elements.totalCount.textContent = tasks.length;
  elements.completedCount.textContent = tasks.filter(
    (item) => item.completed
  ).length;
};

elements.clearAllBtn.addEventListener('click', () => {
  tasks = [];
  renderTasks();
});
elements.clearCompletedBtn.addEventListener('click', () => {
  tasks = tasks.filter((item) => item.completed === false);
  renderTasks();
});
elements.markAllBtn.addEventListener('click', () => {
  tasks.forEach((item) => (item.completed = true));
  renderTasks();
});

renderTasks();
