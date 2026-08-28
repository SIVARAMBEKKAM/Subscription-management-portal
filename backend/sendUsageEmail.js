const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD
    }
});

const sendUsageEmail = async (email, name, subscriptions) => {

    const rows = subscriptions.map(sub => `
        <tr>
            <td style="padding:8px;border:1px solid #ddd;">${sub.vendor}</td>
            <td style="padding:8px;border:1px solid #ddd;">
                Please update this week's usage
            </td>
        </tr>
    `).join("");

    const html = `
        <h2>Hello ${name},</h2>

        <p>
            It's time to update your weekly subscription usage.
        </p>

        <table
            style="border-collapse:collapse;width:100%;"
        >
            <tr>
                <th style="border:1px solid #ddd;padding:10px;">
                    Subscription
                </th>
                <th style="border:1px solid #ddd;padding:10px;">
                    Action
                </th>
            </tr>

            ${rows}

        </table>

        <br>

        <a
            href="http://localhost:3000/usage"
            style="
                background:#4F46E5;
                color:white;
                padding:12px 25px;
                text-decoration:none;
                border-radius:6px;
            "
        >
            Update Weekly Usage
        </a>

        <br><br>

        <p>Thank you,<br>SubOptimize Team</p>
    `;

    await transporter.sendMail({
        from: process.env.EMAIL,
        to: email,
        subject: "Weekly Subscription Usage Reminder",
        html
    });

};

module.exports = sendUsageEmail;