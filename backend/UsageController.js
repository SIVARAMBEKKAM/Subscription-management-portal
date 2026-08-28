const Usage = require("./UsageModel");

// ======================================
// SAVE OR UPDATE WEEKLY USAGE
// ======================================

const saveWeeklyUsage = async (req, res) => {

    try {

        const {

            userId,
            subscriptionId,
            weekStart,
            weekEnd,
            weeklyUsage

        } = req.body;

        const daysUsed = Object.values(weeklyUsage).filter(day => day).length;

        const daysNotUsed = 7 - daysUsed;

        const usagePercentage = (daysUsed / 7) * 100;

        let usage = await Usage.findOne({

            userId,
            subscriptionId,
            weekStart,
            weekEnd

        });

        if (usage) {

            usage.weeklyUsage = weeklyUsage;
            usage.daysUsed = daysUsed;
            usage.daysNotUsed = daysNotUsed;
            usage.usagePercentage = usagePercentage;

            await usage.save();

            return res.status(200).json({

                success: true,
                message: "Usage Updated Successfully",
                usage

            });

        }

        usage = await Usage.create({

            userId,
            subscriptionId,
            weekStart,
            weekEnd,
            weeklyUsage,
            daysUsed,
            daysNotUsed,
            usagePercentage

        });

        res.status(201).json({

            success: true,
            message: "Usage Saved Successfully",
            usage

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};


// ======================================
// CURRENT WEEK USAGE
// ======================================

const getCurrentWeekUsage = async (req, res) => {

    try {

        const { subId } = req.params;

        const today = new Date();

        const firstDay = new Date(today);

        const day = today.getDay();

        const diff = day === 0 ? -6 : 1 - day;

        firstDay.setDate(today.getDate() + diff);

        firstDay.setHours(0, 0, 0, 0);

        const lastDay = new Date(firstDay);

        lastDay.setDate(firstDay.getDate() + 6);

        lastDay.setHours(23, 59, 59, 999);

        const usage = await Usage.findOne({

            subscriptionId: subId,
            weekStart: firstDay,
            weekEnd: lastDay

        });

        res.json({

            success: true,
            usage

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};


// ======================================
// GRAPH DATA
// ======================================

const getUsageHistory = async (req, res) => {

    try {

        const { subscriptionId } = req.params;

        const usage = await Usage.find({

            subscriptionId

        })

        .sort({

            weekStart: 1

        });

        res.json({

            success: true,
            usage

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};


// ======================================
// ALL USER USAGE
// ======================================

const getUserUsage = async (req, res) => {

    try {

        const { userId } = req.params;

        const usage = await Usage.find({

            userId

        })

        .populate("subscriptionId");

        res.json({

            success: true,
            usage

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

    saveWeeklyUsage,

    getCurrentWeekUsage,

    getUsageHistory,

    getUserUsage

};