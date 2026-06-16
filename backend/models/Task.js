const db = require('../config/db');

const Task = {
  create: async (userId, title, description) => {
    const [result] = await db.query(
      'INSERT INTO tasks (user_id, title, description) VALUES (?,?,?)',
      [userId, title, description]
    );
    return result.insertId;
  },

  findByUserId: async (userId) => {
    const [rows] = await db.query('SELECT * FROM tasks WHERE user_id =? ORDER BY created_at DESC', [userId]);
    return rows;
  },

 update: async (id, userId, title, description, status) => {
  await db.query(
    'UPDATE tasks SET title=?, description=?, status=? WHERE id=? AND user_id=?',
    [title, description, status, id, userId]
  );
},
  delete: async (id, userId) => {
    await db.query('DELETE FROM tasks WHERE id=? AND user_id=?', [id, userId]);
  }
};

module.exports = Task;