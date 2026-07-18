const mongoose = require('mongoose'); // <--- CRITICAL: Mongoose import

const mealLogSchema = new mongoose.Schema({
    // Link to the User who logged the meal (references the 'User' model)
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    // Link to the food item from the Cafeteria Menu (references the 'FoodItem' model)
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
    // The amount consumed (used by the front-end to scale calories)
    servingSize: {
        type: Number,
        required: true,
        default: 1,
        min: 0.1
    },
    // The calculated calorie value at the time of logging (REQUIRED by Mongoose)
    caloriesAtTimeOfLog: {
        type: Number,
        required: true
    },
    // Category of meal (Breakfast, Lunch, etc.)
    mealType: {
        type: String,
        enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'],
        required: true
    }
});

module.exports = mongoose.model('MealLog', mealLogSchema);