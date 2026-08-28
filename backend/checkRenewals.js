const Subscription = require('./subscriptionmodel');
const sendReminderEmail = require('./sendReminderEmail');

const REMINDER_WINDOWS = [
  { days: 7, field: 'sevenDay' },
  { days: 2, field: 'twoDay' },
  { days: 1, field: 'oneDay' }
];

async function checkRenewals() {
  const now = new Date();
  let sentCount = 0;

  for (const { days, field } of REMINDER_WINDOWS) {
    const target = new Date(now);
    target.setDate(now.getDate() + days);

    const startOfDay = new Date(target.setHours(0, 0, 0, 0));
    const endOfDay = new Date(new Date(target).setHours(23, 59, 59, 999));

    const subs = await Subscription.find({
      renewalDate: { $gte: startOfDay, $lte: endOfDay },
      [`remindersSent.${field}`]: false
    }).populate('user');

    for (const sub of subs) {
      await sendReminderEmail(sub.user.email, sub, days);
      sub.remindersSent[field] = true;
      await sub.save();
      sentCount++;
    }
  }

  return sentCount;
}

module.exports = checkRenewals;