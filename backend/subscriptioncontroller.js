const Subscription = require("./subscriptionmodel");


// Add Subscription

const addSubscription = async (req, res) => {

    try {

        const subscription = await Subscription.create({

            userId: req.body.userId,
            vendor: req.body.vendor,
            category: req.body.category,
            amount: req.body.amount,
            billingCycle: req.body.billingCycle,
            renewalDate: req.body.renewalDate,
            status: req.body.status,
            notes: req.body.notes

        });

        res.status(201).json({

            success: true,
            message: "Subscription Added Successfully",
            subscription

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};



const getSubscriptions = async (req, res) => {

    try {

        const subscriptions = await Subscription.find({

            userId: req.params.userId

        }).sort({ createdAt: -1 });

        res.status(200).json({

            success: true,
            count: subscriptions.length,
            subscriptions

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });
    }
    }
    const getSubscriptionById = async (req, res) => {

    try {

        const subscription = await Subscription.findById(req.params.id);

        if (!subscription) {

            return res.status(404).json({
                success: false,
                message: "Subscription not found"
            });

        }

        res.status(200).json({

            success: true,
            subscription

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};
const updateSubscription = async (req, res) => {

    try {

        const subscription = await Subscription.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new: true }

        );

        res.status(200).json({

            success: true,

            subscription

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};const deleteSubscription = async (req, res) => {

    try {

        await Subscription.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,

            message: "Subscription Deleted"

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};



module.exports = {

    addSubscription,

    getSubscriptions,

    getSubscriptionById,

    updateSubscription,

    deleteSubscription

};