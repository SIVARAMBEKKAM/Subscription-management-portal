const User = require("./usermodel");
const Subscription = require("./subscriptionmodel");
const transporter = require("./mailer");

const getWeeklyUsageReminder = async (req, res) => {

    try {

        // Get all users
        const users = await User.find();

        const result = [];

        // Loop through each user
        for (const user of users) {

            const subscriptions = await Subscription.find({

                userId: user._id,
                status: "Active"

            });

            // Skip users without subscriptions
            if (subscriptions.length === 0) {

                continue;

            }

            result.push({

                userId: user._id,

                name: user.name,

                email: user.email,

                subscriptions

            });

        }

        res.status(200).json({

            success: true,

            users: result

        });

    }

    catch (err) {

    console.log("EMAIL ERROR:", err);

    res.status(500).json({

        success:false,

        message:err.message

    });

}

};
;const sendTestEmail = async (req, res) => {

    try {

        await transporter.sendMail({

            from: `"SubOptimize" <${process.env.EMAIL}>`,

            to: req.body.email,

            subject: "Welcome to SubOptimize",

            html: `

                <h2>🎉 Welcome to SubOptimize</h2>

                <p>Your email service is working successfully.</p>

                <p>You will now receive:</p>

                <ul>

                    <li>📅 Weekly Usage Reminders</li>

                    <li>🔔 Renewal Notifications</li>

                    <li>📊 Monthly Reports</li>

                </ul>

                <p>Thank you for using <b>SubOptimize</b>.</p>

            `

        });

        res.json({

            success: true,

            message: "Email Sent Successfully"

        });

    }

    catch(err){

        res.status(500).json({

            success:false,

            message:err.message

        });

    }

};

const sendRenewalReminders = async (req, res) => {

    try {

        // How many days ahead to look (default 3, override with ?days=7)
        const daysAhead = parseInt(req.query.days) || 3;

        const now = new Date();
        const futureDate = new Date();
        futureDate.setDate(now.getDate() + daysAhead);

        // Find active subscriptions renewing between now and futureDate
        const subscriptions = await Subscription.find({
            status: "Active",
            renewalDate: { $gte: now, $lte: futureDate }
        });

        if (subscriptions.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No upcoming renewals in this window",
                emailsSent: 0
            });
        }

        // Group subscriptions by userId
        const byUser = {};
        for (const sub of subscriptions) {
            const uid = sub.userId.toString();
            if (!byUser[uid]) byUser[uid] = [];
            byUser[uid].push(sub);
        }

        let emailsSent = 0;
        const errors = [];

        for (const userId of Object.keys(byUser)) {

            const user = await User.findById(userId);
            if (!user || !user.email) continue;

            const userSubs = byUser[userId];

            const rows = userSubs.map(sub => `
                <tr>
                    <td style="padding:8px;border:1px solid #ddd;">${sub.vendor}</td>
                    <td style="padding:8px;border:1px solid #ddd;">${sub.category}</td>
                    <td style="padding:8px;border:1px solid #ddd;">₹${sub.amount}</td>
                    <td style="padding:8px;border:1px solid #ddd;">${sub.billingCycle}</td>
                    <td style="padding:8px;border:1px solid #ddd;">${new Date(sub.renewalDate).toDateString()}</td>
                </tr>
            `).join("");

            const html = `
                <h2>🔔 Upcoming Renewals</h2>
                <p>Hi ${user.name || "there"},</p>
                <p>You have ${userSubs.length} subscription(s) renewing in the next ${daysAhead} day(s):</p>
                <table style="border-collapse:collapse;width:100%;">
                    <thead>
                        <tr>
                            <th style="padding:8px;border:1px solid #ddd;">Vendor</th>
                            <th style="padding:8px;border:1px solid #ddd;">Category</th>
                            <th style="padding:8px;border:1px solid #ddd;">Amount</th>
                            <th style="padding:8px;border:1px solid #ddd;">Cycle</th>
                            <th style="padding:8px;border:1px solid #ddd;">Renews On</th>
                        </tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
                <p>Manage or cancel any of these anytime in SubOptimize.</p>
            `;

            try {
                await transporter.sendMail({
                    from: `"SubOptimize" <${process.env.EMAIL}>`,
                    to: user.email,
                    subject: `You have ${userSubs.length} subscription(s) renewing soon`,
                    html
                });
                emailsSent++;
            } catch (mailErr) {
                errors.push({ userId, email: user.email, error: mailErr.message });
            }
        }

        res.status(200).json({
            success: true,
            message: `Sent ${emailsSent} renewal reminder email(s)`,
            emailsSent,
            errors
        });

    } catch (err) {
        console.log("RENEWAL EMAIL ERROR:", err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

module.exports = {
    getWeeklyUsageReminder,
    sendTestEmail,
    sendRenewalReminders   // add this
};