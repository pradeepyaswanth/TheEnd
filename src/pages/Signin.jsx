import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Signin.css';
import { findUser, setCurrentUser } from '../utils/authUtils';

const Signin = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      alert('Please fill all fields');
      return;
    }

    const user = findUser(name.trim(), email.trim(), password);
    if (user) {
      setCurrentUser(user);
      alert('Successfully signed in');
      navigate('/dashboard');
    } else {
      alert('Invalid credentials. Please check name, email and password.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Sign in to your account</h2>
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
          <button className="btn btn-primary" type="submit">Sign In</button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? <button className="link-btn" onClick={() => navigate('/signup')}>Sign up</button></p>
        </div>
      </div>
    </div>
  );
};

export default Signin;
