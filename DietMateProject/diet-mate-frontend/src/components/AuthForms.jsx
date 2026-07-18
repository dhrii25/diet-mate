// diet-mate-frontend/src/components/AuthForms.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthForms = ({ type }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const isSignup = type === 'signup';
    const endpoint = `/api/auth/${type}`;

    // Base URL for the backend API
    const API_BASE_URL = 'http://localhost:5000';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!email || !password || (isSignup && !name)) {
            setError('All fields are required.');
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(
                `${API_BASE_URL}${endpoint}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, password }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                // Throw the error message provided by the Express backend
                throw new Error(data.message || 'Authentication failed.');
            }

            // --- SUCCESS ---
            // Save the user info and JWT token to local storage
            localStorage.setItem('userInfo', JSON.stringify(data));

            // Redirect authenticated user to the meal logging page
            navigate('/log');

        } catch (err) {
            console.error(err);
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setLoading(false);
        }
    };

    // --- Styling for better visual appearance ---
    const formStyle = {
        maxWidth: '400px',
        margin: '50px auto',
        padding: '30px',
        border: '1px solid #ddd',
        borderRadius: '12px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        backgroundColor: 'white'
    };
    const inputStyle = {
        width: 'calc(100% - 20px)',
        padding: '10px',
        marginBottom: '15px',
        border: '1px solid #ccc',
        borderRadius: '5px'
    };
    const buttonStyle = {
        padding: '10px 15px',
        backgroundColor: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '1em'
    };

    return (
        <div style={formStyle}>
            <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>
                {isSignup ? 'Create Account' : 'Welcome Back'}
            </h2>

            {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '15px' }}>Error: {error}</p>}

            <form onSubmit={handleSubmit}>
                {isSignup && (
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Name:</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={inputStyle} disabled={loading} />
                    </div>
                )}
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={inputStyle} disabled={loading} />
                </div>
                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Password:</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={inputStyle} disabled={loading} />
                </div>

                <button type="submit" style={buttonStyle} disabled={loading}>
                    {loading ? (isSignup ? 'Registering...' : 'Logging In...') : (isSignup ? 'Register' : 'Log In')}
                </button>

                <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.9em' }}>
                    {isSignup ? "Already have an account? " : "Need an account? "}
                    <span
                        onClick={() => navigate(isSignup ? '/login' : '/signup')}
                        style={{ color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                        {isSignup ? "Log In" : "Sign Up"}
                    </span>
                </p>
            </form>
        </div>
    );
};

// --- CRITICAL EXPORT LINE ---
export default AuthForms;