# Task Manager App - MyClickBook Intern Assignment

 1. Project Overview
A responsive Task Manager web application built for MyClickBook Full Stack Intern Assessment.  
Users can register, login with JWT authentication, and manage their personal tasks with full CRUD operations.  
**Tech**: React + Vite | Node.js + Express | MySQL

 2. Features Implemented
- **User Authentication**: Register & Login with bcrypt password hashing + JWT tokens
- **Task CRUD**: Create, Read, Update, Delete tasks 
- **Protected Routes**: Only logged-in users can access `/tasks` page
- **User-specific data**: Each user sees only their own tasks using `user_id` foreign key
- **Responsive UI**: Works on mobile + desktop

 3. Technologies Used
| Layer | Tech Stack |
| --- | --- |
| Frontend | React 18, Vite, React Router, Axios, CSS |
| Backend | Node.js, Express.js, JWT, bcryptjs |
| Database | MySQL, mysql2/promise |
| Tools | Postman, Git/GitHub |

4. Database Schema
**users table**
```sql
id INT PRIMARY KEY AUTO_INCREMENT
name VARCHAR(100) NOT NULL
email VARCHAR(100) UNIQUE NOT NULL  
password VARCHAR(255) NOT NULL - bcrypt hashed
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

5. API Endpoints

Method       Endpoint              Auth                                             Description

POST        /api/auth/register      No                                         Register new user
POST        /api/auth/login         No                                         Login + return JWT token
GET         /api/tasks              Yes                                        Get all tasks for logged user
POST        /api/tasks              Yes                                        Create new task
PUT         /api/tasks/:id          Yes                                        Update task
DELETE      /api/tasks/:id          Yes                                        Delete task


Auth header: Authorization: Bearer <JWT_TOKEN>


6. Setup and Run Instructions

Prerequisites: Node.js v18+, MySQL, XAMPP/WAMP

Step 1: Database Setup

Open phpMyAdmin/MySQL and run:
     
CREATE DATABASE taskmanager;
USE taskmanager;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);


Step 2: Backend Setup

cd backend
npm install express cors bcryptjs jsonwebtoken mysql2
node server.js

Server runs on http://localhost:5000


Step 3: Frontend Setup

cd frontend
npm install axios react-router-dom
npm run dev 

App runs on http://localhost:5173

Test Account: Register a new user or use any email + password you registered


7. Development Approach

Designed DB: users 1-to-many relation with tasks
2. Built backend APIs first, tested with Postman
3. Implemented JWT auth middleware for protected routes
4. Built React frontend with protected routing
5. Fixed DB connection issue by adding database: 'taskmanager' in db.js
6. Added error handling and responsive CSS

8. Assumptions / Decisions

Used mysql2/promise for async/await instead of callbacks
JWT expires in 7 days for testing
ON DELETE CASCADE: deleting user deletes all their tasks
Kept UI simple to focus on core CRUD + Auth functionality

9. Use of AI Tools

Tools: Meta AI
Used for: 
Debugging MySQL ER_NO_DB_ERROR and JWT_SECRET mismatch
Generating Express route boilerplate code
Structuring this README
Benefit: AI helped identify missing database field in db.js which fixed "No database selected" error.

10. Links

GitHub Repo: github.com
Live Demo: [Add Vercel link after deployment]
Backend API: [Add Render link after deployment]
Made for Projkeez Group Pvt Ltd - MyClickBook Intern Assessment 2026





