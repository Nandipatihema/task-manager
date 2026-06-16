const db = require('../config/db'); // ✅ This line was missing
const Task = require('../models/Task');

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.findByUserId(req.user.id);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const taskId = await Task.create(req.user.id, title, description);
    res.json({ id: taskId, title, description, status: 'pending' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Fixed updateTask - now imports db
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    // Get existing task first
    const [existing] = await db.query('SELECT * FROM tasks WHERE id=? AND user_id=?', [id, req.user.id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const task = existing[0];
    const newTitle = title?? task.title;
    const newDesc = description?? task.description;
    const newStatus = status?? task.status;

    await Task.update(id, req.user.id, newTitle, newDesc, newStatus);
    res.json({ message: 'Task updated', status: newStatus });
  } catch (err) {
    console.log('UPDATE ERROR:', err);
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    await Task.delete(id, req.user.id);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};