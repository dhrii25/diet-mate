// diet-mate-backend/routes/auth.js
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// --- CRUCIAL: Read JWT Secret from .env ---
// This prevents the server from crashing during token generation
// In BOTH auth.js and authMiddleware.js:
const JWT_SECRET = process.env.JWT_SECRET;
// OR, if you used the temporary fix:
// const JWT_SECRET = 'A_TEMPORARY_FIX_SECRET_FOR_TESTING';
const TOKEN_EXPIRY = '1h';
// --- Helper function to generate a JWT token ---
const generateToken = (id) => {
    // If JWT_SECRET is undefined (due to .env error), this will fail.
    return jwt.sign({ id }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
};

// ===============================================
// POST /api/auth/signup - Register a new user
// ===============================================
router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Please enter email and password.' });
    }

    try {
        // 1. Check if the user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists.' });
        }

        // 2. Create the user (Password hashing is automatic)
        const user = await User.create({ name, email, password });

        // 3. Respond with user details and a new JWT token
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
            message: 'User created successfully.'
        });

    } catch (error) {
        // Log the specific error to the console for debugging
        console.error('Signup Error:', error);
        // Send generic 500 error to the front-end
        res.status(500).json({ message: 'Server error during signup.' });
    }
});

// ===============================================
// POST /api/auth/login - Authenticate a user
// ===============================================
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Please enter email and password.' });
    }

    try {
        // routes/auth.js (Login route - CORRECTED QUERY)
        // The '.select('+password')' forces Mongoose to include the hash
        const user = await User.findOne({ email }).select('+password');
        // ...
        if (user && (await user.comparePassword(password))) {

            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
                message: 'Login successful.'
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password.' });
        }
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server error during login.' });
    }
});

module.exports = router;