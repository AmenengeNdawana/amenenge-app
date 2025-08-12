import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import './SplashScreen.css';
import { ModeContext } from './App';

function SplashScreen() {
  const { mode, setMode } = useContext(ModeContext);
  return (
    <div className="splash-container">
      <div className="splash-logo">
        <img src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png" alt="App Logo" style={{ width: 100, height: 100 }} />
      </div>
      <h1 className="splash-title">Welcome to Amenenge's App.</h1>
      <div style={{ marginBottom: 24 }}>
        <label htmlFor="mode-select" style={{ color: '#fff', fontWeight: 600, marginRight: 12 }}>App Mode:</label>
        <select id="mode-select" value={mode} onChange={e => setMode(e.target.value)} style={{ padding: '8px 16px', borderRadius: 6 }}>
          <option value="default">Default</option>
          <option value="dark">Dark</option>
          <option value="light">Light</option>
        </select>
      </div>
      <div className="splash-actions">
        <Link to="/register" className="splash-btn">Sign Up</Link>
        <Link to="/login" className="splash-btn">Login</Link>
      </div>
    </div>
  );
}

export default SplashScreen;
