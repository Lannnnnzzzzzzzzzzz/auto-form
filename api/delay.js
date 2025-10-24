// In-memory storage for user delays (in production, use a database)
const userDelays = new Map();

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ error: 'Email required' });
  }

  if (req.method === 'GET') {
    // Get user's delay info
    const userInfo = userDelays.get(email) || {
      usageCount: 0,
      lastUsed: null,
      isPremium: false,
    };

    let canUse = true;
    let waitTime = 0;

    if (!userInfo.isPremium && userInfo.lastUsed) {
      const now = Date.now();
      const timePassed = now - userInfo.lastUsed;
      const requiredWait = (userInfo.usageCount - 1) * 5 * 60 * 1000; // 5 minutes per usage

      if (timePassed < requiredWait) {
        canUse = false;
        waitTime = Math.ceil((requiredWait - timePassed) / 1000); // seconds
      }
    }

    return res.status(200).json({
      canUse,
      waitTime,
      usageCount: userInfo.usageCount,
      isPremium: userInfo.isPremium,
    });
  }

  if (req.method === 'POST') {
    const { action } = req.body;

    if (action === 'increment') {
      // Increment usage count
      const userInfo = userDelays.get(email) || {
        usageCount: 0,
        lastUsed: null,
        isPremium: false,
      };

      userInfo.usageCount += 1;
      userInfo.lastUsed = Date.now();
      userDelays.set(email, userInfo);

      return res.status(200).json({ success: true, usageCount: userInfo.usageCount });
    }

    if (action === 'upgrade') {
      // Upgrade to premium
      const userInfo = userDelays.get(email) || {
        usageCount: 0,
        lastUsed: null,
        isPremium: false,
      };

      userInfo.isPremium = true;
      userDelays.set(email, userInfo);

      return res.status(200).json({ success: true, isPremium: true });
    }

    return res.status(400).json({ error: 'Invalid action' });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
