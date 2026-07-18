const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors'); // Import CORS middleware
const authRoutes = require('./routes/auth'); // Check local path: Ensure file is named auth.js
const mealLogRoutes = require('./routes/log'); // THIS LINE (APPROXIMATELY LINE 6) IS CAUSING THE ERROR: Ensure file is named log.js
// ... imports ...
const foodRouter = require('./routes/food');
// ...

// <-- This line tells Express to use the foodRouter for /api/food
// ...
// Load environment variables from .env file
dotenv.config();

const app = express();

// --- CORS Configuration ---
// Define the specific origins that are allowed to access your API
const allowedOrigins = [
    'http://localhost:5173', // Your React development server
    // Add production URL here later
];

const corsOptions = {
    origin: function (origin, callback) {
        // Check if the request origin is in the allowed list, or if the origin is undefined (e.g., non-browser requests like Postman)
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], // Allow necessary methods
    credentials: true, // Allow cookies/authorization headers to be sent
};

// Use CORS middleware
app.use(cors(corsOptions));
// --------------------------
app.use('/api/food', foodRouter);
// Middleware to parse JSON bodies
app.use(express.json());

// --- Database Connection ---
// The application will crash here if MONGODB_URI is undefined or invalid.
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected successfully!'))
    .catch(err => console.error('MongoDB connection error:', err));

// --- API Routes ---
// Base route for authentication
app.use('/api/auth', authRoutes);
// Base route for meal logging
app.use('/api/log', mealLogRoutes);

// Default route for testing server status
app.get('/', (req, res) => {
    res.status(200).send('DietMate Backend API is running.');
});

// --- Server Startup ---
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
    console.log(`Access the API at http://localhost:${PORT}`);
});