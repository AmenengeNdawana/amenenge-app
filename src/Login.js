import React, { useState, useEffect } from 'react';
import './Login.css';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from './scr/firebase';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate('/home'); // Redirect if already logged in
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, form.email, form.password);
      navigate('/home');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
          alt="Login Featured"
          style={{ width: 80, height: 80, opacity: 0.7, borderRadius: 16, boxShadow: '0 2px 8px rgba(30,30,60,0.10)' }}
        />
      </div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <div style={{ position: 'relative' }}>
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              style={{ paddingRight: '36px' }}
            />
            <span
              onClick={togglePassword}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#1976d2',
                cursor: 'pointer',
                fontSize: '1.2rem',
                display: 'flex',
                alignItems: 'center',
                background: 'transparent',
                border: 'none',
                padding: 0
              }}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
        </div>
        <button type="submit">Login</button>
      </form>
      {error && <div style={{color: 'red', marginTop: '16px'}}>{error}</div>}
      {!user && (
        <div className="login-links">
          <span>Don't have an account?</span> <Link to="/register">Register</Link>
        </div>
      )}
    </div>
  );
}

export default Login;
