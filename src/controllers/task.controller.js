// Business logic for each task endpoint.
const Task = require('../models/task.model');
const HttpError = require('../utils/HttpError');

const pick = ({ title, description, isCompleted, dueDate }) =>
  Object.fromEntries(
    Object.entries({ title, description, isCompleted, dueDate }).filter(([, v]) => v !== undefined)
  );

// POST /api/tasks
exports.createTask = async (req, res) => {
  const task = await Task.create(pick(req.body));
  res.status(201).location(`/api/tasks/${task.id}`).json({ success: true, data: task });
};

// GET /api/tasks  (optional ?completed=true|false)
exports.listTasks = async (req, res) => {
  const filter = {};
  if (req.query.completed !== undefined) {
    filter.isCompleted = req.query.completed === 'true';
  }
  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: tasks.length, data: tasks });
};

// GET /api/tasks/:id
exports.getTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) throw new HttpError(404, `Task ${req.params.id} not found`);
  res.status(200).json({ success: true, data: task });
};

// PUT /api/tasks/:id  -> replaces the whole task (missing optional fields reset)
exports.replaceTask = async (req, res) => {
  const replacement = {
    title: req.body.title,
    description: req.body.description ?? '',
    isCompleted: req.body.isCompleted ?? false,
    dueDate: req.body.dueDate ?? null,
  };
  // Every field is overwritten; createdAt is kept, updatedAt is refreshed.
  const task = await Task.findByIdAndUpdate(req.params.id, replacement, {
    new: true,
    runValidators: true,
  });
  if (!task) throw new HttpError(404, `Task ${req.params.id} not found`);
  res.status(200).json({ success: true, data: task });
};

// PATCH /api/tasks/:id -> updates only the fields that were sent
exports.updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, pick(req.body), {
    new: true,
    runValidators: true,
  });
  if (!task) throw new HttpError(404, `Task ${req.params.id} not found`);
  res.status(200).json({ success: true, data: task });
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) throw new HttpError(404, `Task ${req.params.id} not found`);
  res.status(204).end();
};
