import React from 'react';
import './Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <div className="nav-content">
          <h1>Dashboard</h1>
          <button onClick={onLogout} className="logout-button">
            Logout
          </button>
        </div>
      </nav>
      
      <div className="dashboard-content">
        <div className="welcome-card">
          <h2>Welcome, {user.firstName} {user.lastName}!</h2>
          <p>You have successfully logged into your account.</p>
          <div className="user-info">
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Account Created:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <h3>Profile</h3>
            <p>Manage your account settings and preferences</p>
          </div>
          <div className="feature-card">
            <h3>Settings</h3>
            <p>Configure your application preferences</p>
          </div>
          <div className="feature-card">
            <h3>Security</h3>
            <p>Update your password and security settings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;