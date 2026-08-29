const express = require("express");

const router = express.Router();

const {

    addSubscription,

    getSubscriptions,

    getSubscriptionById,

    updateSubscription,

    deleteSubscription

} = require("./subscriptioncontroller");


// Add Subscription
router.post("/add", addSubscription);

router.get("/details/:id", getSubscriptionById);

router.put("/update/:id", updateSubscription);

router.delete("/delete/:id", deleteSubscription);

router.get("/:userId", getSubscriptions);


module.exports = router;