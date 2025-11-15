import React, { useState } from 'react';
import './AuthForms.css';

const Login = ({ onFormSwitch, onLogin }) => {
const [formData, setFormData] = useState({
    email: '',
    password: ''
});
const [errors, setErrors] = useState({});

const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
    ...prev,
    [name]: value
    }));
    
    if (errors[name]) {
    setErrors(prev => ({
        ...prev,
        [name]: ''
    }));
    }
};

const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
    newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
    newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};

const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === formData.email && u.password === formData.password);
    
    if (user) {
        onLogin(user);
    } else {
        setErrors({ general: 'Invalid email or password' });
    }
    }
};

return (
    <form className="auth-form" onSubmit={handleSubmit}>
    <h2>Sign In</h2>
    
    {errors.general && <div className="error-message">{errors.general}</div>}
    
    <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
        type="email"
        id="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        className={errors.email ? 'error' : ''}
        placeholder="Enter your email"
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
    </div>

    <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
        type="password"
        id="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        className={errors.password ? 'error' : ''}
        placeholder="Enter your password"
        />
        {errors.password && <span className="error-text">{errors.password}</span>}
    </div>

    <button type="submit" className="auth-button">Sign In</button>

    <div className="form-switch">
        <p>
        Don't have an account?{' '}
        <span 
            className="switch-link" 
            onClick={() => onFormSwitch('signup')}
        >
            Sign up
        </span>
        </p>
    </div>
    </form>
);
};

export default Login;