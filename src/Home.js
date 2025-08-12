import React from 'react';
import { useAuth } from './AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/'); // Go to index (SplashScreen) page
  };

  React.useEffect(() => {
    // Prevent forward navigation by replacing history
    window.history.pushState(null, '', window.location.href);
    const handlePopState = (e) => {
      window.history.pushState(null, '', window.location.href);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e3f2fd 0%, #fff 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Segoe UI, Arial, sans-serif',
    }}>
      <div style={{
        background: '#fff',
        padding: '40px 32px',
        borderRadius: 18,
        boxShadow: '0 4px 32px rgba(30,30,60,0.12)',
        maxWidth: 500,
        textAlign: 'center',
        marginBottom: 32,
      }}>
        <img src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png" alt="Welcome" style={{ width: 80, height: 80, marginBottom: 18, opacity: 0.8, borderRadius: 16 }} />
        <h1 style={{ color: '#1976d2', fontWeight: 700, fontSize: '2.2rem', marginBottom: 12 }}>
          Welcome{user && user.displayName ? `, ${user.displayName}` : ''}!
        </h1>
        <p style={{ color: '#333', fontSize: '1.15rem', marginBottom: 18 }}>
          You are now logged in to Amenenge's App. Here you can add, manage, and organize your items with ease. Click below to get started!
        </p>
        <Link to="/add-item" style={{
          display: 'inline-block',
          marginTop: 12,
          padding: '14px 36px',
          background: 'linear-gradient(90deg, #43a047 0%, #64b5f6 100%)',
          color: '#fff',
          borderRadius: 10,
          fontWeight: 700,
          textDecoration: 'none',
          fontSize: '1.15rem',
          boxShadow: '0 2px 8px rgba(30,30,60,0.10)'
        }}>
          Add & Manage Items
        </Link>
        <button onClick={() => navigate('/')} style={{
          marginTop: 18,
          marginRight: 12,
          padding: '12px 32px',
          borderRadius: 10,
          background: '#90caf9',
          color: '#1976d2',
          border: 'none',
          fontWeight: 700,
          fontSize: '1.1rem',
          boxShadow: '0 2px 8px rgba(30,30,60,0.10)'
        }}>
          Back to Home
        </button>
        <button onClick={handleLogout} style={{
          marginTop: 18,
          padding: '12px 32px',
          borderRadius: 10,
          background: '#e57373',
          color: '#fff',
          border: 'none',
          fontWeight: 700,
          fontSize: '1.1rem',
          boxShadow: '0 2px 8px rgba(30,30,60,0.10)'
        }}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Home;
