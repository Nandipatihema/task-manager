import React, { useState } from 'react';
import Header from '../../components/Header';
import GetTasks from '../../components/GetTasks';
import axios from 'axios';

const Tasks = ({ setAuth }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const token = localStorage.getItem('token');

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    try {
      await axios.post('http://localhost:5000/api/tasks', { title, description }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTitle('');
      setDescription('');
      window.location.reload();
    } catch (err) {
      alert('Failed to add task');
    }
  };

  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh' }}>
      <Header setAuth={setAuth} />
      <div style={{ maxWidth: '800px', margin: '30px auto', padding: '0 20px' }}>
        <form onSubmit={handleAddTask} style={{ background: 'white', padding: '25px', borderRadius: '12px', marginBottom: '30px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginTop: 0, color: '#2f3542' }}>Add New Task</h3>
          <input type="text" placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '8px', border: '2px solid #e0e6ed', boxSizing: 'border-box', fontSize: '15px' }} />
          <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '8px', border: '2px solid #e0e6ed', boxSizing: 'border-box', minHeight: '80px', fontSize: '15px', fontFamily: 'inherit' }} />
          <button type="submit" style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '15px' }}>Add Task</button>
        </form>
        <GetTasks />
      </div>
    </div>
  );
};

export default Tasks;