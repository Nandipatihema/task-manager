import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UpdateTask from '../UpdateTask';
import TaskSkeleton from '../TaskSkeleton';

const GetTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const token = localStorage.getItem('token');

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTasks();
    } catch (err) {
      alert('Delete failed');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  if (loading) return <TaskSkeleton />;

  return (
    <div>
      {tasks.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#a4b0be', marginTop: '50px' }}>No tasks yet. Add one above!</p>
      ) : (
        tasks.map(task => (
          <div key={task.id} style={{ background: 'white', padding: '20px', borderRadius: '12px', marginBottom: '15px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <h4 style={{ margin: '0 0 8px 0', color: '#2f3542' }}>{task.title}</h4>
            <p style={{ margin: '0 0 15px 0', color: '#57606f' }}>{task.description}</p>
            <button onClick={() => setEditingTask(task)} style={{ marginRight: '10px', padding: '8px 16px', background: '#667eea', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Edit</button>
            <button onClick={() => deleteTask(task.id)} style={{ padding: '8px 16px', background: '#ff4757', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Delete</button>
          </div>
        ))
      )}
      {editingTask && <UpdateTask task={editingTask} onClose={() => { setEditingTask(null); fetchTasks(); }} />}
    </div>
  );
};

export default GetTasks;