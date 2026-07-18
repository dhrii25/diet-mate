const express = require('express');
const router = express.Router();
const MealLog = require('../models/MealLog');
const { protect } = require('../middleware/authMiddleware');
const mongoose = require('mongoose'); // <--- CRITICAL FIX: IMPORT MISSING

// Helper function to generate an array of the last 7 dates
const getLastSevenDays = () => {
    const dates = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateString = d.toISOString().substring(0, 10);
        dates.push(dateString);
    }
    return dates;
};

// ===============================================
// GET /api/report/progress - Gets total calories logged for the last 7 days
// ===============================================
router.get('/progress', protect, async (req, res) => {
    const userId = req.user._id;

    // Calculate the start date for the MongoDB query
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    try {
        const reportData = await MealLog.aggregate([
            // 1. Filter: Select only logs belonging to the current user within the last 7 days
            {
                $match: {
                    // Ensure ObjectId comparison by explicitly converting userId
                    userId: new mongoose.Types.ObjectId(userId),
                    dateLogged: { $gte: sevenDaysAgo }
                }
            },
            // 2. Group: Group the data by the day it was logged
            {
                $group: {
                    _id: {
                        $dateToString: { format: "%Y-%m-%d", date: "$dateLogged" }
                    },
                    totalCalories: { $sum: "$caloriesAtTimeOfLog" }
                }
            },
            // 3. Sort: Order the results by date
            { $sort: { "_id": 1 } }
        ]);

        // --- Post-processing to ensure all 7 days are included (0 if empty) ---
        const lastSevenDays = getLastSevenDays();
        const resultsMap = new Map(reportData.map(item => [item._id, item.totalCalories]));

        const finalReport = lastSevenDays.map(date => ({
            date: date,
            totalCalories: resultsMap.get(date) || 0 // Default to 0 if no data exists
        }));

        res.status(200).json(finalReport);

    } catch (error) {
        console.error("Reporting error:", error);
        res.status(500).json({ message: "Failed to generate report data." });
    }
});

module.exports = router;