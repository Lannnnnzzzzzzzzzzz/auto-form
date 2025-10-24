import express from 'express';
import cors from 'cors';
import { google } from 'googleapis';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// In-memory storage
const userDelays = new Map();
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

// Forms API endpoint
app.post('/api/forms', async (req, res) => {
  try {
    const { accessToken, formId, questions } = req.body;

    if (!accessToken || !formId || !questions) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const oauth2Client = new google.auth.OAuth2();
    oauth2Client.setCredentials({ access_token: accessToken });

    const forms = google.forms({ version: 'v1', auth: oauth2Client });

    const requests = questions.map((q, index) => ({
      createItem: {
        item: {
          title: q.question,
          questionItem: {
            question: {
              required: false,
              choiceQuestion: {
                type: 'RADIO',
                options: q.options.map(opt => ({ value: opt.text })),
              },
            },
          },
        },
        location: {
          index: index,
        },
      },
    }));

    requests.unshift({
      updateFormInfo: {
        info: {
          title: 'Auto-Generated Form',
          description: 'Created with LNNForm',
        },
        updateMask: 'title,description',
      },
    });

    await forms.forms.batchUpdate({
      formId: formId,
      requestBody: { requests: requests },
    });

    const formInfo = await forms.forms.get({ formId: formId });

    return res.status(200).json({
      success: true,
      editUrl: `https://docs.google.com/forms/d/${formId}/edit`,
      responseUrl: formInfo.data.responderUri,
    });
  } catch (error) {
    console.error('Error creating form:', error);
    return res.status(500).json({
      error: 'Failed to create form',
      details: error.message,
    });
  }
});

// Auth endpoint
app.post('/api/auth', async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({ error: 'Missing credential' });
    }

    const payload = JSON.parse(
      Buffer.from(credential.split('.')[1], 'base64').toString()
    );

    return res.status(200).json({
      success: true,
      user: {
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
      },
    });
  } catch (error) {
    console.error('Auth error:', error);
    return res.status(500).json({
      error: 'Authentication failed',
      details: error.message,
    });
  }
});

// Delay management endpoints
app.get('/api/delay', (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ error: 'Email required' });
  }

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
    const requiredWait = Math.max(0, (userInfo.usageCount - 1) * 5 * 60 * 1000);

    if (timePassed < requiredWait) {
      canUse = false;
      waitTime = Math.ceil((requiredWait - timePassed) / 1000);
    }
  }

  return res.status(200).json({
    canUse,
    waitTime,
    usageCount: userInfo.usageCount,
    isPremium: userInfo.isPremium,
  });
});

app.post('/api/delay', (req, res) => {
  const { email, action } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email required' });
  }

  if (action === 'increment') {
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
});

// Admin endpoints
app.post('/api/admin/login', (req, res) => {
  const { email, password } = req.body;

  if (email === adminCredentials.email && password === adminCredentials.password) {
    return res.status(200).json({
      success: true,
      token: 'admin_token_' + Date.now(),
    });
  }

  return res.status(401).json({ error: 'Invalid credentials' });
});

app.get('/api/admin/dashboard', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('admin_token_')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  return res.status(200).json({
    users,
    pricing,
  });
});

app.post('/api/admin/pricing', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('admin_token_')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { tier, price } = req.body;

  if (pricing[tier]) {
    pricing[tier].price = price;
    return res.status(200).json({ success: true, pricing });
  }

  return res.status(400).json({ error: 'Invalid tier' });
});

app.listen(PORT, 'localhost', () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
});
