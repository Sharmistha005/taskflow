// The tasks array is the single source of truth.
// Change the array, then call render(). Never edit the cards directly.
const STATUSES = ['todo', 'doing', 'done'];

let tasks = [
  { id: 1, title: 'Revise for exams', priority: 'high', due: '2026-12-28', status: 'todo' },
  { id: 2, title: 'Write project README', priority: 'low', due: '2026-12-30', status: 'todo' },
  { id: 3, title: 'Build Kanban layout', priority: 'high', due: '2026-12-26', status: 'doing' },
  { id: 4, title: 'Style task cards', priority: 'medium', due: '2026-12-27', status: 'doing' },
  { id: 5, title: 'Set up project folder', priority: 'medium', due: '2026-12-22', status: 'done' },
  { id: 6, title: 'Initialise Git repository', priority: 'low', due: '2026-12-22', status: 'done' },
];

const board = document.getElementById('board');
const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-input');
const priorityInput = document.getElementById('task-priority');
const dueInput = document.getElementById('task-due');

function formatDate(value) {
  const date = new Date(value + 'T00:00:00');
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

function capitalise(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function makeButton(label, action, description, disabled) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.dataset.action = action;
  button.title = description;
  button.setAttribute('aria-label', description);
  button.disabled = disabled;
  return button;
}

function createCard(task) {
  const card = document.createElement('article');
  card.className = 'task-card';
  card.dataset.id = task.id;

  // textContent keeps what the user types as plain text, not HTML.
  const title = document.createElement('h3');
  title.className = 'task-title';
  title.textContent = task.title;

  const priority = document.createElement('span');
  priority.className = `priority priority-${task.priority}`;
  priority.textContent = capitalise(task.priority);

  card.append(title, priority);

  if (task.due) {
    const date = document.createElement('p');
    date.className = 'task-date';
    date.append('Due: ');
    const time = document.createElement('time');
    time.dateTime = task.due;
    time.textContent = formatDate(task.due);
    date.append(time);
    card.append(date);
  }

  const index = STATUSES.indexOf(task.status);
  const actions = document.createElement('div');
  actions.className = 'card-actions';
  actions.append(
    makeButton('←', 'left', 'Move left', index === 0),
    makeButton('→', 'right', 'Move right', index === STATUSES.length - 1),
    makeButton('Delete', 'delete', 'Delete task', false)
  );
  card.append(actions);

  return card;
}

// Clears every column and redraws it from the tasks array.
function render() {
  document.querySelectorAll('.column').forEach((column) => {
    const status = column.dataset.status;
    const matching = tasks.filter((task) => task.status === status);

    column.querySelectorAll('.task-card').forEach((card) => card.remove());
    matching.forEach((task) => column.append(createCard(task)));
    column.querySelector('.task-count').textContent = `(${matching.length})`;
  });
}

// Add a task
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  if (!title) {
    titleInput.focus();
    return;
  }

  tasks.push({
    id: Date.now(),
    title,
    priority: priorityInput.value,
    due: dueInput.value,
    status: 'todo',
  });

  form.reset();
  render();
});

// Move or delete: one click listener for the whole board (event delegation)
board.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const id = Number(button.closest('.task-card').dataset.id);
  const task = tasks.find((item) => item.id === id);
  if (!task) return;

  const action = button.dataset.action;

  if (action === 'delete') {
    if (confirm(`Delete "${task.title}"?`)) {
      tasks = tasks.filter((item) => item.id !== id);
    }
  } else {
    const step = action === 'right' ? 1 : -1;
    const next = STATUSES[STATUSES.indexOf(task.status) + step];
    if (next) task.status = next;
  }

  render();
});

// Stretch goal: double-click a title to edit it.
board.addEventListener('dblclick', (event) => {
  if (!event.target.classList.contains('task-title')) return;

  const id = Number(event.target.closest('.task-card').dataset.id);
  const task = tasks.find((item) => item.id === id);
  const newTitle = prompt('Edit task title:', task.title);
  if (newTitle && newTitle.trim()) {
    task.title = newTitle.trim();
    render();
  }
});

render();
