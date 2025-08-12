import logo from './logo.svg';
import './App.css';
import Registration from './Registration';
import SplashScreen from './SplashScreen';
import Login from './Login';
import Home from './Home';
// import Items from './Items';
import AddItem from './AddItem';
import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import React, { useState, createContext } from 'react';

export const ModeContext = createContext();

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/login" />;
}

function App() {
  const [mode, setMode] = useState('default');
  React.useEffect(() => {
    document.body.className = '';
    if (mode === 'dark') document.body.classList.add('dark-mode');
    if (mode === 'light') document.body.classList.add('light-mode');
  }, [mode]);
  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/home" element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            } />
            <Route path="/add-item" element={
              <PrivateRoute>
                <AddItem />
              </PrivateRoute>
            } />
          </Routes>
        </Router>
      </AuthProvider>
    </ModeContext.Provider>
  );
}

export default App;
