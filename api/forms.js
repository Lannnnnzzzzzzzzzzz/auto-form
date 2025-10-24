import { google } from 'googleapis';

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { accessToken, formId, questions } = req.body;

    if (!accessToken || !formId || !questions) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Create OAuth2 client with access token
    const oauth2Client = new google.auth.OAuth2();
    oauth2Client.setCredentials({ access_token: accessToken });

    const forms = google.forms({ version: 'v1', auth: oauth2Client });

    // Build batch update requests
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

    // Add form metadata update
    requests.unshift({
      updateFormInfo: {
        info: {
          title: 'Auto-Generated Form',
          description: 'Created with LNNForm',
        },
        updateMask: 'title,description',
      },
    });

    // Execute batch update
    await forms.forms.batchUpdate({
      formId: formId,
      requestBody: {
        requests: requests,
      },
    });

    // Get the form info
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
}
