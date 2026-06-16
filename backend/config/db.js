const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root', // put your MySQL password here
  database: 'taskmanager', // <-- THIS LINE WAS MISSING
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;