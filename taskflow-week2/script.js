// The tasks array is the single source of truth.
// Change the array, then call render(). Never edit cards directly.
const tasks = [
  { id: 1, title: 'Design the landing page', priority: 'high', status: 'todo' },
  { id: 2, title: 'Build the Kanban layout', priority: 'medium', status: 'doing' },
  { id: 3, title: 'Set up GitHub repo', priority: 'low', status: 'done' },
];

const STATUSES = ['todo', 'doing', 'done'];

const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const priorityInput = document.getElementById('task-priority');
const board = document.getElementById('board');

function createButton(label, action, description) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.dataset.action = action;
  button.title = description;
  button.setAttribute('aria-label', description);
  return button;
}

function createCard(task) {
  const card = document.createElement('article');
  card.className = `card ${task.priority}`;
  card.dataset.id = task.id;

  // textContent keeps user input as plain text, not HTML.
  const title = document.createElement('p');
  title.className = 'card-title';
  title.textContent = task.title;

  const priority = document.createElement('span');
  priority.className = 'card-priority';
  priority.textContent = `${task.priority} priority`;

  const left = createButton('←', 'left', 'Move left');
  const right = createButton('→', 'right', 'Move right');
  left.disabled = task.status === STATUSES[0];
  right.disabled = task.status === STATUSES[STATUSES.length - 1];

  const actions = document.createElement('div');
  actions.className = 'card-actions';
  actions.append(left, right, createButton('Delete', 'delete', 'Delete task'));

  card.append(title, priority, actions);
  return card;
}

function render() {
  STATUSES.forEach((status) => {
    const column = document.getElementById(status);
    const matching = tasks.filter((task) => task.status === status);
    column.replaceChildren(...matching.map(createCard));
    document.getElementById(`count-${status}`).textContent = matching.length;
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;

  tasks.push({ id: Date.now(), title, priority: priorityInput.value, status: 'todo' });
  form.reset();
  render();
});

// One listener for every card button (event delegation).
board.addEventListener('click', (event) => {
  const action = event.target.dataset.action;
  if (!action) return;

  const id = Number(event.target.closest('.card').dataset.id);
  const index = tasks.findIndex((task) => task.id === id);
  const task = tasks[index];

  if (action === 'delete') {
    if (!confirm(`Delete "${task.title}"?`)) return;
    tasks.splice(index, 1);
  } else {
    const step = action === 'right' ? 1 : -1;
    task.status = STATUSES[STATUSES.indexOf(task.status) + step];
  }
  render();
});

// Stretch goal: double-click a title to edit it.
board.addEventListener('dblclick', (event) => {
  if (!event.target.classList.contains('card-title')) return;

  const id = Number(event.target.closest('.card').dataset.id);
  const task = tasks.find((item) => item.id === id);
  const newTitle = prompt('Edit task title:', task.title);
  if (newTitle && newTitle.trim()) {
    task.title = newTitle.trim();
    render();
  }
});

render();
