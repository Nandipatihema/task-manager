import React, { useState } from 'react';
import ProfileModel from '../ProfileModel';
import './header.css';

const Header = ({ setAuth }) => {
  const [showProfile, setShowProfile] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <>
      <header className="header">
        <div className="header-content">
          <h2>Task Manager</h2>
          <div className="header-right">
            <div className="user-btn" onClick={() => setShowProfile(true)}>
              {user.name?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
        </div>
      </header>
      
      {showProfile && (
        <ProfileModel 
          user={user} 
          onClose={() => setShowProfile(false)} 
          setAuth={setAuth}
        />
      )}
    </>
  );
};

export default Header;