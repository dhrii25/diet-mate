import React from 'react';
// REMOVED: BrowserRouter (It must only be in main.jsx)
import { Routes, Route, Navigate } from 'react-router-dom';

// Import all required components
// NOTE: Removed 'Signup' as it's handled inside AuthForms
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
        <h1>🍽️ Diet Mate: Cafeteria Tracker</h1>
        <nav style={{ marginTop: '10px' }}>
          <span style={{ margin: '0 10px' }}>|</span>
          <a href="/login" style={{ margin: '0 10px', textDecoration: 'none' }}>Login/Signup</a>
          <span style={{ margin: '0 10px' }}>|</span>
          <a href="/log" style={{ margin: '0 10px', textDecoration: 'none' }}>Log Meal</a>
          <span style={{ margin: '0 10px' }}>|</span>
          <a href="/report" style={{ margin: '0 10px', textDecoration: 'none' }}>Report</a>
          <span style={{ margin: '0 10px' }}>|</span>
        </nav>
      </header>

      {/* Routes is now directly inside App and receives context from main.jsx */}
      <Routes>
        {/* Default route redirects to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* PUBLIC ROUTES (No login required) */}
        <Route path="/login" element={<AuthForms type="login" />} />
        <Route path="/signup" element={<AuthForms type="signup" />} /> {/* <--- CORRECTED LINE */}

        {/* PROTECTED ROUTES */}
        <Route
          path="/log"
          element={
            <ProtectedRoute>
              <LogMeal />
            </ProtectedRoute>
          }
        />

        <Route
          path="/report"
          element={
            <ProtectedRoute>
              <Report />
            </ProtectedRoute>
          }
        />

        {/* Fallback route */}
        <Route
          path="*"
          element={
            <h2 style={{ textAlign: 'center', color: 'gray' }}>
              404 - Page Not Found
            </h2>
          }
        />
      </Routes>
    </div>
  );
}

export default App;