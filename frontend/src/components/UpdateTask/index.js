import React, { useState } from 'react';
import axios from 'axios';

const UpdateTask = ({ task, onClose }) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const token = localStorage.getItem('token');

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/tasks/${task.id}`, { title, description }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onClose();
    } catch (err) {
      alert('Update failed');
    }
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
      <div style={{ background: 'white', padding: '30px', borderRadius: '12px', width: '90%', maxWidth: '500px' }}>
        <h3 style={{ marginTop: 0 }}>Update Task</h3>
        <form onSubmit={handleUpdate}>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '8px', border: '2px solid #e0e6ed', boxSizing: 'border-box' }} />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '8px', border: '2px solid #e0e6ed', boxSizing: 'border-box', minHeight: '80px' }} />
          <button type="submit" style={{ marginRight: '10px', padding: '10px 20px', background: '#667eea', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Update</button>
          <button type="button" onClick={onClose} style={{ padding: '10px 20px', background: '#a4b0be', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
        </form>
      </div>
    </div>
  );
};

export default UpdateTask;