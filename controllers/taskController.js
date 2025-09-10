const { readTasks, writeTasks } = require('../utils/fileHandler');

// Get all tasks (with optional filter, search, sort)
function getTasks(req, res) {
  let tasks = readTasks();
  const { status, search, sort = "id", order = "asc" } = req.query;
  // Filter by status
  if (status) {
    const statuses = status.split(",").map(s => s.trim());
    tasks = tasks.filter(task => statuses.includes(task.status));
  }
  // Search in title/description
  if (search) {
    const keyword = search.toLowerCase();
    tasks = tasks.filter(
      task =>
        task.title.toLowerCase().includes(keyword) ||
        (task.description && task.description.toLowerCase().includes(keyword))
    );
  }

  // Sorting
  const sortOrder = order === "desc" ? -1 : 1;
  tasks.sort((a, b) => {
    if (!a[sort]) return 0;
    if (a[sort] < b[sort]) return -1 * sortOrder;
    if (a[sort] > b[sort]) return 1 * sortOrder;
    return 0;
  });

  res.json(tasks);
}

// Get single task
function getTaskById(req, res) {
  const tasks = readTasks();
  const task = tasks.find(t => String(t.id) === req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.json(task);
}

// Create new task
function createTask(req, res) {
  const tasks = readTasks();
  const { title, description, status} = req.body;

  const newId = tasks.length > 0 
  ? Math.max(...tasks.map(t => t.id)) + 1 
  : 1;

  const newTask = {
    id:newId,
    title,
    description,
    status,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json(newTask);
}

// Update task (PUT: full update)
function updateTask(req, res) {
  const tasks = readTasks();
  const index = tasks.findIndex(t => String(t.id) === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks[index] = {
    ...tasks[index],
    ...req.body,
    updatedAt: new Date()
  };

  writeTasks(tasks);
  res.json({ message: "Task updated", task: tasks[index] });
}

// Delete task
function deleteTask(req, res) {
  let tasks = readTasks();
  const index = tasks.findIndex(t => String(t.id) === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  const deleted = tasks.splice(index, 1);
  writeTasks(tasks);

  res.json({ message: "Task deleted successfully", task: deleted[0] });
}

// Mark task as completed
function markComplete(req, res) {
  const tasks = readTasks();
  const task = tasks.find(t => String(t.id) === req.params.id);

  if (!task) return res.status(404).json({ message: "Task not found" });

  task.status = "Completed";
  task.updatedAt = new Date();
  writeTasks(tasks);

  res.json({ message: "Task marked as Completed", task });
}

// Update only status (PATCH)
function updateStatus(req, res) {
  const tasks = readTasks();
  const { status } = req.body;
  const validStatus = ["To Do", "In Progress", "Completed"];

  if (!status || !validStatus.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${validStatus.join(", ")}` });
  }

  const task = tasks.find(t => String(t.id) === req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });

  task.status = status;
  task.updatedAt = new Date();
  writeTasks(tasks);

  res.json({ message: "Task status updated", task });
}

module.exports = { 
  getTasks, 
  getTaskById, 
  createTask, 
  updateTask, 
  deleteTask,
  markComplete,
  updateStatus
};
