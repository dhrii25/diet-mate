import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
// Import the necessary router component
import { BrowserRouter } from 'react-router-dom'; // NEW IMPORT

// Optional: Import your global CSS if needed
// import './index.css'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* CRITICAL: Wrap the entire App component in BrowserRouter */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);