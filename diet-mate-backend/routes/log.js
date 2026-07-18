const express = require('express');
const router = express.Router();
const MealLog = require('../models/MealLog');
const FoodItem = require('../models/FoodItem');
const { protect } = require('../middleware/authMiddleware');
const mongoose = require('mongoose');

// ===============================================
// POST /api/log/meal
// @desc    Log a new meal for the authenticated user
// @access  Private (Requires JWT)
// ===============================================
router.post('/meal', protect, async (req, res) => {
    // Data received from front-end: servingSize and mealType
    const { foodItemId, servingSize, mealType } = req.body;
    const userId = req.user._id;

    // 1. Basic validation
    if (!foodItemId || !servingSize || servingSize <= 0 || !mealType) {
        return res.status(400).json({ message: 'Missing required fields or invalid serving size.' });
    }

    try {
        // --- 2. CRUCIAL CALORIE LOOKUP AND CALCULATION ---

        // Find the food item to get its calorie base
        const food = await FoodItem.findById(foodItemId);
        if (!food) {
            return res.status(404).json({ message: "Food item not found in menu." });
        }

        // Calculate total calories (This required field must be calculated)
        const loggedCalories = food.calories * servingSize;

        // --- 3. CREATE AND SAVE LOG ENTRY ---

        const newLog = new MealLog({
            userId,
            foodItem: foodItemId,
            servingSize: servingSize,
            caloriesAtTimeOfLog: loggedCalories, // FIELD IS NOW CALCULATED AND ASSIGNED
            mealType: mealType
        });

        await newLog.save(); // This triggers the final validation check

        res.status(201).json({
            message: "Meal logged successfully!",
            totalCalories: loggedCalories
        });

    } catch (error) {
        if (error.name === 'ValidationError') {
            console.error("Meal Log Create Error (Validation):", error.message);
            return res.status(400).json({ message: error.message });
        }
        console.error("Meal Log Create Error:", error);
        res.status(500).json({ message: `Failed to log meal: ${error.message}` });
    }
});

// @route   GET /api/log/recent
// @desc    Get recent meal logs for the authenticated user
// @access  Private (Requires JWT)
router.get('/recent', protect, async (req, res) => {
    try {
        const logs = await MealLog.find({ userId: req.user._id })
            .sort({ dateLogged: -1 })
            .limit(10)
            .populate('foodItem', 'name calories');

        res.status(200).json(logs);
    } catch (error) {
        console.error("Meal Log Fetch Error:", error);
        res.status(500).json({ message: 'Failed to retrieve meal logs.' });
    }
});

module.exports = router;