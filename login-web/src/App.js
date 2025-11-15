import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './Components/Login';
import SignUp from './Components/SignUp';
import Dashboard from './Components/Dashboard';

function App() {
  const [currentForm, setCurrentForm] = useState('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleFormSwitch = (formName) => {
    setCurrentForm(formName);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  };

  if (isAuthenticated) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="App">
      <div className="auth-container">
        <div className="auth-header">
          <h1>Welcome to Our App</h1>
          <p>{currentForm === 'login' ? 'Sign in to your account' : 'Create a new account'}</p>
        </div>
        
        {currentForm === 'login' ? (
          <Login onFormSwitch={handleFormSwitch} onLogin={handleLogin} />
        ) : (
          <SignUp onFormSwitch={handleFormSwitch} onLogin={handleLogin} />
        )}
      </div>
    </div>
  );
}

export default App;