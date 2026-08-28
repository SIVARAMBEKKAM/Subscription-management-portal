const express = require("express");

const router = express.Router();

const {
    getDashboard
} = require("./DashboardController");


// TEST ROUTE MUST COME FIRST
router.get("/test", (req, res) => {

    res.status(200).json({

        success: true,

        message: "Dashboard Route Working"

    });

});


// DASHBOARD ROUTE
router.get("/:userId", getDashboard);


module.exports = router;