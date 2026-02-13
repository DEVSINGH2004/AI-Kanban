let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function allowDrop(e) {
  e.preventDefault();
}

function drop(e) {
  e.preventDefault();
  const taskId = e.dataTransfer.getData("text");
  const newStatus = e.currentTarget.dataset.status;

  const task = tasks.find(t => t.id === taskId);
  if (!task) return;

  task.status = newStatus;
  saveTasks();
  renderTasks();
}

function renderTasks() {
  document.querySelectorAll(".task-list").forEach(list => list.innerHTML = "");

  const mainTasks = tasks.filter(t => !t.parentId);

  mainTasks.forEach(task => {
    const column = document.querySelector(`[data-status="${task.status}"] .task-list`);

    const card = document.createElement("div");
    card.className = "task-card";
    card.draggable = true;

    card.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text", task.id);
      card.classList.add("dragging");
    });

    card.addEventListener("dragend", () => {
      card.classList.remove("dragging");
    });

    card.innerHTML = `
      <strong>${task.title}</strong>
      <p>${task.description}</p>
      <button onclick="mockAIBreakdown('${task.id}')">🤖 Break with AI</button>
      <button onclick="editTask('${task.id}')">Edit</button>
      <button onclick="deleteTask('${task.id}')">Delete</button>
    `;

    // Render subtasks
    const subtasks = tasks.filter(t => t.parentId === task.id);
    subtasks.forEach(sub => {
      const subCard = document.createElement("div");
      subCard.className = "task-card subtask";
      subCard.innerHTML = `
        <strong>↳ ${sub.title}</strong>
        <p>${sub.description}</p>
        <button onclick="deleteTask('${sub.id}')">Delete</button>
      `;
      card.appendChild(subCard);
    });

    column.appendChild(card);
  });
}

function addTask(status) {
  const title = prompt("Enter task title:");
  const description = prompt("Enter task description:");

  if (!title) return;

  tasks.push({
    id: Date.now().toString(),
    title,
    description,
    status,
    parentId: null
  });

  saveTasks();
  renderTasks();
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  const newTitle = prompt("Edit title:", task.title);
  const newDesc = prompt("Edit description:", task.description);

  if (newTitle !== null) task.title = newTitle;
  if (newDesc !== null) task.description = newDesc;

  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  // Remove task and its subtasks
  tasks = tasks.filter(t => t.id !== id && t.parentId !== id);

  saveTasks();
  renderTasks();
}

/* -----------------------------
   MOCK AI BREAKDOWN
------------------------------ */

function mockAIBreakdown(parentId) {
  const parentTask = tasks.find(t => t.id === parentId);
  if (!parentTask) return;

  alert("🤖 AI is thinking...");

  const mockSubtasks = [
    "Research requirements",
    "Design solution structure",
    "Implement core logic"
  ];

  mockSubtasks.forEach(title => {
    tasks.push({
      id: Date.now().toString() + Math.random(),
      title,
      description: "Auto-generated subtask",
      status: parentTask.status,
      parentId: parentId
    });
  });

  saveTasks();
  renderTasks();
}

renderTasks();
