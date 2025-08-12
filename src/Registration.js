import React, { useState, useEffect } from 'react';
import './Registration.css';
import { auth, db } from './scr/firebase';
import { createUserWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const natureImages = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1444065381814-865dc9da92c0?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1465378790032-7f0e0c5ed7c7?auto=format&fit=crop&w=1200&q=80'
];

function Registration() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [showReset, setShowReset] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate('/'); // Redirect if already logged in
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    // Strong password validation
    const password = form.password;
    const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
    if (!strongRegex.test(password)) {
      setMessage('Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.');
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        username: form.username,
        email: form.email
      });
      setMessage('Congratulations, you just registered! Please log in with your email and password.');
      setTimeout(() => navigate('/login'), 2000); // Redirect to login after 2 seconds
      setForm({ username: '', email: '', password: '' });
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await sendPasswordResetEmail(auth, resetEmail);
      setMessage('Password reset email sent! Check your inbox.');
      setShowReset(false);
      setResetEmail('');
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Sliding background logic
  const [bgIndex, setBgIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex(i => (i + 1) % natureImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div
        className="registration-bg-slider"
        style={{
          minHeight: '100vh',
          width: '100vw',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: -1,
          backgroundImage: `url(${natureImages[bgIndex]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'background-image 1s ease-in-out'
        }}
      />
      <div className="registration-container" style={{ position: 'relative', zIndex: 2 }}>
  <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Username:</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>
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
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
    <button type="submit">Sign Up</button>
        </form>
        <button style={{marginTop: '16px'}} onClick={() => setShowReset(!showReset)}>
          Forgot Password?
        </button>
        {showReset && (
          <form onSubmit={handleResetPassword} style={{marginTop: '12px'}}>
            <label>Enter your email to reset password:</label>
            <input
              type="email"
              value={resetEmail}
              onChange={e => setResetEmail(e.target.value)}
              required
            />
            <button type="submit">Send Reset Email</button>
          </form>
        )}
        {message && <div style={{marginTop: '18px', color: 'green'}}>{message}</div>}
      </div>
    </>
  );
}

export default Registration;
