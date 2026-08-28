const cron = require("node-cron");

const User = require("../Usermodel");
const Subscription = require("../Subscriptionmodel");

const sendUsageEmail = require("../utils/sendUsageEmail");

const weeklyReminder = () => {

    cron.schedule("0 18 * * 0", async () => {

        console.log("Running Weekly Reminder...");

        try {

            const users = await User.find();

            for (const user of users) {

                const subscriptions = await Subscription.find({
                    userId: user._id
                });

                if (subscriptions.length === 0)
                    continue;

                await sendUsageEmail(
                    user.email,
                    user.name,
                    subscriptions
                );

                console.log(
                    `Reminder sent to ${user.email}`
                );
            }

        } catch (err) {

            console.log(err);

        }

    });

};

module.exports = weeklyReminder;