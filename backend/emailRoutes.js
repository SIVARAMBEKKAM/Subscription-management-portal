const express = require("express");
const {
    getWeeklyUsageReminder,
    sendTestEmail,
    sendRenewalReminders
} = require("./emailController");
const router = express.Router();


router.get("/weekly-usage", getWeeklyUsageReminder);
router.post("/send-test", sendTestEmail);
router.post("/send-renewal-reminders", sendRenewalReminders); // new
module.exports = router;