// diet-mate-backend/routes/report.js
const express = require('express');
const router = express.Router();
const MealLog = require('../models/MealLog');
const { protect } = require('../middleware/authMiddleware'); // Security guard

// ===============================================
// GET /api/report/progress - Gets total calories logged for the last 7 days
// ===============================================
router.get('/progress', protect, async (req, res) => {
    // Get the userId from the verified JWT token
    const userId = req.user._id;

    // Calculate the date 7 days ago to set the starting point for the report
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0); // Set time to midnight for accurate day grouping

    try {
        // MongoDB Aggregation Pipeline: This is the most efficient way to process and summarize data.
        const reportData = await MealLog.aggregate([
            // 1. Filter: Select only logs belonging to the current user within the last 7 days
            {
                $match: {
                    userId: userId,
                    dateLogged: { $gte: sevenDaysAgo }
                }
            },
            // 2. Group: Group the data by the day it was logged
            {
                $group: {
                    _id: {
                        $dateToString: { format: "%Y-%m-%d", date: "$dateLogged" }
                    },
                    // Sum up the calories from all logs within that day
                    totalCalories: { $sum: "$caloriesAtTimeOfLog" }
                }
            },
            // 3. Sort: Order the results by date
            {
                $sort: { "_id": 1 }
            }
        ]);

        // Send the structured report data back to the front-end
        res.status(200).json(reportData);

    } catch (error) {
        console.error("Reporting error:", error);
        res.status(500).json({ message: "Failed to generate report data." });
    }
});

module.exports = router;