const express = require('express');
const db = require('../config/db');
const jwt = require('jsonwebtoken');

const router = express.Router();
const JWT_SECRET = 'taskmanager_secret_2026'; // MUST BE SAME AS authRoutes

// Middleware to verify token
const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader ||!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET); // SAME SECRET
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token is not valid' });
  }
};

// GET all tasks for logged in user
router.get('/', auth, async (req, res) => {
  try {
    const [tasks] = await db.query(
      'SELECT * FROM tasks WHERE user_id =? ORDER BY id DESC',
      [req.userId]
    );
    res.json(tasks);
  } catch (err) {
    console.log('Get tasks error:', err);
    res.status(500).json({ message: err.message });
  }
});

// POST create new task
router.post('/', auth, async (req, res) => {
  try {
    console.log('POST /api/tasks hit'); // debug 1
    console.log('userId from token:', req.userId); // debug 2
    console.log('Request body:', req.body); // debug 3

    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const [result] = await db.query(
      'INSERT INTO tasks (user_id, title, description) VALUES (?,?,?)',
      [req.userId, title, description || '']
    );

    console.log('DB Insert result:', result); // debug 4
    res.status(201).json({ id: result.insertId, title, description });

  } catch (err) {
    console.log('FULL ERROR:', err); // This will show exact MySQL error
    res.status(500).json({ message: err.message });
  }
});

// PUT update task
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, description } = req.body;
    const taskId = req.params.id;

    const [result] = await db.query(
      'UPDATE tasks SET title =?, description =? WHERE id =? AND user_id =?',
      [title, description, taskId, req.userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task updated successfully' });
  } catch (err) {
    console.log('Update task error:', err);
    res.status(500).json({ message: err.message });
  }
});

// DELETE task
router.delete('/:id', auth, async (req, res) => {
  try {
    const taskId = req.params.id;

    const [result] = await db.query(
      'DELETE FROM tasks WHERE id =? AND user_id =?',
      [taskId, req.userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    console.log('Delete task error:', err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;