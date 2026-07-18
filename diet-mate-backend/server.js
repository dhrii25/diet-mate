// diet-mate-backend/server.js
require('dotenv').config();
// diet-mate-backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
// diet-mate-backend/server.js




// ... rest of the code ...
// --- ROUTER IMPORTS ---
// Ensure these files exist and export 'router' correctly
const foodRouter = require('./routes/food');
const authRouter = require('./routes/auth');
const logRouter = require('./routes/log');
const reportRouter = require('./routes/report');

const app = express();
const PORT = process.env.PORT || 5000;

// --- MIDDLEWARE ---
app.use(cors()); // Enables cross-origin requests from your front-end
app.use(express.json()); // Parses incoming JSON request bodies

// --- ROUTE REGISTRATION ---
app.use('/api/food', foodRouter); // Public menu data
app.use('/api/auth', authRouter); // Login and Signup
app.use('/api/log', logRouter);   // Secured meal logging
app.use('/api/report', reportRouter); // Secured data reports

// --- DATABASE CONNECTION AND SERVER START (Correct Order) ---
// This connects to local MongoDB using the variable from your .env file
mongoose.connect(process.env.DATABASE_URL)
    .then(() => {
        console.log('✅ Connected to MongoDB: Diet Mate Database');

        // Server starts only IF database connection succeeds
        app.listen(PORT, () => {
            console.log(`🚀 Diet Mate API running on http://localhost:${PORT}`);
        });
    })
    .catch(err => console.error('❌ DB Connection Error:', err));