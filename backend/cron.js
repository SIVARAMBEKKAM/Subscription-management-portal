const express = require('express');
const router = express.Router();
const checkRenewals = require('./checkRenewals');

router.post('/check-renewals', async (req, res) => {
  // simple shared-secret check so randoms can't trigger it
  const secret = req.headers['x-cron-secret'];
  if (secret !== process.env.CRON_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const sentCount = await checkRenewals();
    res.json({ success: true, sentCount });
  } catch (err) {
    console.error('Renewal check failed:', err);
    res.status(500).json({ error: 'Failed to check renewals' });
  }
});

module.exports = router;