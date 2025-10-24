// In-memory storage (in production, use a database)
const adminCredentials = {
  email: 'admin@lnnform.com',
  password: 'lnnform',
};

const pricing = {
  starter: { name: 'StarterPack', price: 0 },
  premium: { name: 'Premium', price: 12000 },
  premiumPlus: { name: 'Premium+', price: 22000 },
};

const users = [];

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST' && req.url === '/api/admin/login') {
    const { email, password } = req.body;

    if (email === adminCredentials.email && password === adminCredentials.password) {
      return res.status(200).json({
        success: true,
        token: 'admin_token_' + Date.now(),
      });
    }

    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Verify admin token for protected routes
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('admin_token_')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method === 'GET' && req.url === '/api/admin/dashboard') {
    return res.status(200).json({
      users,
      pricing,
    });
  }

  if (req.method === 'POST' && req.url === '/api/admin/pricing') {
    const { tier, price } = req.body;

    if (pricing[tier]) {
      pricing[tier].price = price;
      return res.status(200).json({ success: true, pricing });
    }

    return res.status(400).json({ error: 'Invalid tier' });
  }

  return res.status(404).json({ error: 'Not found' });
}
