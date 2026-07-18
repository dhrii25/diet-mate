import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';

// Import all required components
import AuthForms from './components/AuthForms';
import FoodList from './components/FoodList';
import LogMeal from './components/LogMeal';
import Report from './components/Report';

import './App.css'; // Import global styles

// --- Component to manage protected routes ---
const ProtectedRoute = ({ children }) => {
  const userInfo = localStorage.getItem('userInfo');
  return userInfo ? children : <Navigate to="/login" />;
};

function App() {
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  // Load user name from local storage on mount or update
  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      // Assuming 'userInfo' contains a 'name' field
      setUserName(JSON.parse(userInfo).name);
    } else {
      setUserName('');
    }

    // Listen for storage changes (though not strictly necessary for this scope)
    const handleStorageChange = () => {
      const updatedInfo = localStorage.getItem('userInfo');
      if (updatedInfo) {
        setUserName(JSON.parse(updatedInfo).name);
      } else {
        setUserName('');
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    setUserName('');
    navigate('/login');
  };

  return (
    <div className="App">
      <header
        style={{
          textAlign: 'center',
          padding: '20px',
          backgroundColor: '#f5f5f5',
          borderBottom: '1px solid #ddd',
        }}
      >
        <h1 style={{ marginBottom: '5px' }}>🍽️ Diet Mate: Cafeteria Tracker</h1>

        {/* Welcome Message and Logout Button */}
        {userName && (
          <div style={{ marginBottom: '15px' }}>
            <span style={{ fontWeight: '600', color: '#28a745', fontSize: '1.1em' }}>
              Welcome, {userName}!
            </span>
          </div>
        )}

        <nav style={{ marginTop: '10px' }}>
          <span style={{ margin: '0 10px' }}>|</span>
          {userName ? (
            <span onClick={handleLogout} style={{ margin: '0 10px', textDecoration: 'underline', cursor: 'pointer', color: '#dc3545' }}>
              Logout
            </span>
          ) : (
            <a href="/login" style={{ margin: '0 10px', textDecoration: 'none' }}>
              Login
            </a>
          )}
          <span style={{ margin: '0 10px' }}>|</span>
          <a href="/log" style={{ margin: '0 10px', textDecoration: 'none' }}>Log Meal</a>
          <span style={{ margin: '0 10px' }}>|</span>
          <a href="/report" style={{ margin: '0 10px', textDecoration: 'none' }}>Report</a>
          <span style={{ margin: '0 10px' }}>|</span>
        </nav>
      </header>

      <Routes>
        {/* Default route redirects to log if authenticated, otherwise login */}
        <Route path="/" element={userName ? <Navigate to="/log" replace /> : <Navigate to="/login" replace />} />

        {/* PUBLIC ROUTES */}
        <Route path="/login" element={<AuthForms type="login" setUserName={setUserName} />} />
        <Route path="/signup" element={<AuthForms type="signup" setUserName={setUserName} />} />

        {/* PROTECTED ROUTES */}
        <Route path="/log" element={<ProtectedRoute><LogMeal /></ProtectedRoute>} />
        <Route path="/report" element={<ProtectedRoute><Report /></ProtectedRoute>} />

        {/* Fallback route */}
        <Route path="*" element={<h2 style={{ textAlign: 'center', color: 'gray' }}>404 - Page Not Found</h2>} />
      </Routes>
    </div>
  );
}

export default App;