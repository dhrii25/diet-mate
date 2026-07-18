// diet-mate-backend/routes/food.js - Public Menu Fetch

const express = require('express');
const router = express.Router();
const FoodItem = require('../models/FoodItem');
// NOTE: DO NOT import { protect } here, or the route will fail.

// @route   GET /api/food
// @desc    Retrieve the full cafeteria menu
// @access  PUBLIC (No JWT required)
router.get('/', async (req, res) => {
    try {
        const foodItems = await FoodItem.find().sort({ name: 1 });
        res.json(foodItems);
    } catch (err) {
        res.status(500).json({ message: "Error fetching food items", error: err.message });
    }
});

module.exports = router;