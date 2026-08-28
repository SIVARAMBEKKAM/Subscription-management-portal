const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail', // swap for your provider if not Gmail
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

function getMessage(daysBefore) {
  if (daysBefore === 1) return 'renews tomorrow';
  if (daysBefore === 2) return 'renews in 2 days';
  return `renews in ${daysBefore} days`;
}

async function sendReminderEmail(to, subscription, daysBefore) {
  const label = getMessage(daysBefore);
  const dateStr = subscription.renewalDate.toDateString();

  await transporter.sendMail({
    from: `"SubOptimize" <${process.env.EMAIL_USER}>`,
    to,
    subject: `Reminder: ${subscription.name} ${label}`,
    html: `
      <div style="font-family: sans-serif; padding: 16px;">
        <h2>Upcoming Renewal</h2>
        <p>Your subscription to <b>${subscription.name}</b> ${label}, on <b>${dateStr}</b>.</p>
        <p>Log in to SubOptimize to manage or cancel it before then.</p>
      </div>
    `
  });

  console.log(`Reminder sent to ${to} for ${subscription.name} (${daysBefore} days)`);
}

module.exports = sendReminderEmail;