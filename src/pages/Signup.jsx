import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Signup.css';
import { addUser, findUserByEmail } from '../utils/authUtils';

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!name.trim() || !email.trim() || !password.trim()) {
      alert('Please fill all fields');
      return;
    }

    const existing = findUserByEmail(email.trim());
    if (existing) {
      alert('An account with this email already exists. Please sign in.');
      return;
    }

    addUser({ name: name.trim(), email: email.trim(), password });
    alert('You have successfully signed up. Now sign in.');
    navigate('/signin');
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Create an account</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
          </label>
          <label>
            Email
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
          </label>
          <button className="btn btn-primary" type="submit">Sign Up</button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <button className="link-btn" onClick={() => navigate('/signin')}>Sign in</button></p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
