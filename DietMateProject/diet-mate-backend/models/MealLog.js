// diet-mate-backend/models/MealLog.js
const mongoose = require('mongoose');

const mealLogSchema = new mongoose.Schema({
    // Link to the User who logged the meal (required for personalized tracking)
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    // Link to the food item from the Cafeteria Menu
    foodItem: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'FoodItem',
        required: true
    },
    // When the meal was logged/eaten
    dateLogged: {
        type: Date,
        default: Date.now
    },
    // Portion size (e.g., 1 serving, 0.5 serving) - crucial for calorie accuracy
    servingSize: {
        type: Number,
        required: true,
        default: 1,
        min: 0.1
    },
    // Store the calorie value at the time of logging (for easier historical reports)
    caloriesAtTimeOfLog: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model('MealLog', mealLogSchema);