const express = require("express");

const router = express.Router();

const {
    saveWeeklyUsage,
    getUsageHistory,
    getCurrentWeekUsage,
    getUserUsage
} = require("./UsageController");


// Save / Update weekly usage
router.post(
    "/save",
    saveWeeklyUsage
);


// Get usage history for one subscription
router.get(
    "/history/:subscriptionId",
    getUsageHistory
);


// Get current week usage
router.get(
    "/current/:subId",
    getCurrentWeekUsage
);


// Get all usage for one user
router.get(
    "/user/:userId",
    getUserUsage
);


module.exports = router;