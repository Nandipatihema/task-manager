import React from 'react';
import { useNavigate } from 'react-router-dom';
import './profile.css';

const ProfileModel = ({ user, onClose, setAuth }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuth(false);
    navigate('/login');
    onClose();
  };

  return (
    <div className="profile-overlay" onClick={onClose}>
      <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="profile-header">
          <div className="avatar">{user.name?.charAt(0).toUpperCase() || 'U'}</div>
          <h3>{user.name || 'User'}</h3>
          <p>{user.email || 'email@example.com'}</p>
        </div>

        <div className="profile-body">
          <div className="info-row">
            <span>User ID:</span>
            <span>{user.id}</span>
          </div>
        </div>

        <button className="logout-modal-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfileModel;