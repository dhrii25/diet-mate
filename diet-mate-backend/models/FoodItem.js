const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema({
    // Name of the item (e.g., 'Apple', 'Grilled Chicken Salad')
    name: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    // Standard serving size description (e.g., '100g', '1 medium apple', '1 serving')
    servingDescription: {
        type: String,
        required: true,
        default: '1 serving'
    },
    // Nutritional data per serving (Crucial for meal calculations)
    calories: {
        type: Number,
        required: true,
        min: 0
    },
    protein: {
        type: Number,
        default: 0
    },
    carbs: {
        type: Number,
        default: 0
    },
    fat: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

// Ensure unique index is created on startup
foodItemSchema.index({ name: 1 }, { unique: true });

module.exports = mongoose.model('FoodItem', foodItemSchema);