const express = require('express');
const router = express.Router();
const MealLog = require('../models/MealLog'); // Assuming you have a MealLog model
const { protect } = require('../middleware/authMiddleware'); // Import the security guard

// @route   POST /api/log/meal
// @desc    Log a new meal for the authenticated user
// @access  Private (Requires JWT)
router.post('/meal', protect, async (req, res) => {
    // After 'protect' runs, req.user contains the authenticated user's details.
    const { foodItemId, quantity, mealType } = req.body;

    // Using req.user._id which is guaranteed to be a valid MongoDB ObjectId by the middleware
    const userId = req.user._id;

    // Basic validation
    if (!foodItemId || !quantity || !mealType) {
        return res.status(400).json({ message: 'Missing required fields for meal logging.' });
    }

    try {
        const mealLog = await MealLog.create({
            userId,
            foodItem: foodItemId,
            quantity,
            mealType,
            // Assuming current date/time is handled by Mongoose timestamps
        });

        res.status(201).json(mealLog);
    } catch (error) {
        // This catches the Mongoose validation errors or database issues
        console.error("Meal Log Create Error:", error);
        res.status(500).json({ message: `Failed to log meal: ${error.message}` });
    }
});

// @route   GET /api/log/recent
// @desc    Get recent meal logs for the authenticated user
// @access  Private (Requires JWT)
router.get('/recent', protect, async (req, res) => {
    try {
        // Fetch logs for the authenticated user only
        const logs = await MealLog.find({ userId: req.user._id })
            .sort({ createdAt: -1 }) // Sort by most recent
            .limit(10)
            .populate('foodItem', 'name calories'); // Populate food item details

        res.status(200).json(logs);
    } catch (error) {
        console.error("Meal Log Fetch Error:", error);
        res.status(500).json({ message: 'Failed to retrieve meal logs.' });
    }
});

module.exports = router;