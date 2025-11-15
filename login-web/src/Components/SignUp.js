import React, { useState } from 'react';
import './AuthForms.css';

const SignUp = ({ onFormSwitch, onLogin }) => {
const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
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

    if (!formData.firstName.trim()) {
    newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
    newErrors.lastName = 'Last name is required';
    }

    if (!formData.email) {
    newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
    newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
    newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
    newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
    newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};

const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existingUser = users.find(u => u.email === formData.email);
    
    if (existingUser) {
        setErrors({ general: 'User with this email already exists' });
        return;
    }

    
    const newUser = {
        id: Date.now().toString(),
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password, 
        createdAt: new Date().toISOString()
    };

    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

      // Auto-login the new user
    onLogin(newUser);
    }
};

return (
    <form className="auth-form" onSubmit={handleSubmit}>
    <h2>Create Account</h2>
    
    {errors.general && <div className="error-message">{errors.general}</div>}
    
    <div className="name-fields">
        <div className="form-group">
        <label htmlFor="firstName">First Name</label>
        <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className={errors.firstName ? 'error' : ''}
            placeholder="First name"
        />
        {errors.firstName && <span className="error-text">{errors.firstName}</span>}
        </div>

        <div className="form-group">
        <label htmlFor="lastName">Last Name</label>
        <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className={errors.lastName ? 'error' : ''}
            placeholder="Last name"
        />
        {errors.lastName && <span className="error-text">{errors.lastName}</span>}
        </div>
    </div>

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
        placeholder="Create a password"
        />
        {errors.password && <span className="error-text">{errors.password}</span>}
    </div>

    <div className="form-group">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
        type="password"
        id="confirmPassword"
        name="confirmPassword"
        value={formData.confirmPassword}
        onChange={handleChange}
        className={errors.confirmPassword ? 'error' : ''}
        placeholder="Confirm your password"
        />
        {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
    </div>

    <button type="submit" className="auth-button">Create Account</button>

    <div className="form-switch">
        <p>
        Already have an account?{' '}
        <span 
            className="switch-link" 
            onClick={() => onFormSwitch('login')}
        >
            Sign in
        </span>
        </p>
    </div>
    </form>
);
};

export default SignUp;