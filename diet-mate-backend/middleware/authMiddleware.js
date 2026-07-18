// diet-mate-backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// NOTE: Use the exact same secret key defined in routes/auth.js
// In BOTH auth.js and authMiddleware.js:
const JWT_SECRET = process.env.JWT_SECRET;
// OR, if you used the temporary fix:
// const JWT_SECRET = 'A_TEMPORARY_FIX_SECRET_FOR_TESTING';
const protect = async (req, res, next) => {
    let token;

    // 1. Check if the Authorization header exists and starts with 'Bearer'
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // Get token from header (it looks like: "Bearer TOKEN_STRING")
            token = req.headers.authorization.split(' ')[1];

            // 2. Verify the token using the secret key
            const decoded = jwt.verify(token, JWT_SECRET);

            // 3. Find the user by ID from the token payload (excluding the password)
            // and attach the user object to the request.
            req.user = await User.findById(decoded.id).select('-password');

            next(); // Move to the next middleware or route handler

        } catch (error) {
            console.error(error);
            // If verification fails (e.g., token expired, invalid signature)
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    // If no token is provided in the header
    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};

module.exports = { protect };