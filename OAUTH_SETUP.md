# Google OAuth & Forms API Setup Instructions

## Current Limitation

⚠️ **Important**: The current implementation uses `@react-oauth/google` which provides ID tokens for authentication, but **does not** provide access tokens needed for the Google Forms API.

To make the form generation feature fully functional, you need to implement a proper OAuth2 authorization code flow.

## What Works Now

✅ User authentication (login/logout)  
✅ User profile display  
✅ Delay system (server-side)  
✅ Premium upgrade system  
✅ Admin console  
✅ UI/UX and all frontend features

## What Needs OAuth2 Access Tokens

❌ Creating/updating Google Forms via API (requires `https://www.googleapis.com/auth/forms` scope)

## How to Fix This

### Option 1: Implement Full OAuth2 Flow (Recommended for Production)

1. **Create OAuth2 Credentials in Google Cloud Console**:
   - Go to https://console.cloud.google.com/
   - Create a new project or select existing
   - Enable Google Forms API
   - Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
   - Application type: Web application
   - Add authorized redirect URIs: `https://your-domain.com/api/oauth/callback`
   - Copy Client ID and Client Secret

2. **Implement Authorization Code Flow**:
   ```javascript
   // In your backend (server.js or new oauth.js file)
   import { google } from 'googleapis';

   const oauth2Client = new google.auth.OAuth2(
     process.env.GOOGLE_CLIENT_ID,
     process.env.GOOGLE_CLIENT_SECRET,
     'https://your-domain.com/api/oauth/callback'
   );

   // Redirect user to consent screen
   app.get('/api/oauth/authorize', (req, res) => {
     const authUrl = oauth2Client.generateAuthUrl({
       access_type: 'offline',
       scope: [
         'https://www.googleapis.com/auth/userinfo.profile',
         'https://www.googleapis.com/auth/userinfo.email',
         'https://www.googleapis.com/auth/forms'
       ],
     });
     res.redirect(authUrl);
   });

   // Handle callback
   app.get('/api/oauth/callback', async (req, res) => {
     const { code } = req.query;
     const { tokens } = await oauth2Client.getToken(code);
     
     // Store tokens securely (database, encrypted session, etc.)
     // tokens.access_token - use this for API calls
     // tokens.refresh_token - use this to get new access tokens
     
     res.redirect('/');
   });
   ```

3. **Update Frontend**:
   - Remove `@react-oauth/google`
   - Add a "Connect Google" button that redirects to `/api/oauth/authorize`
   - Store and use the access token from the OAuth callback

4. **Token Management**:
   - Store refresh tokens securely in a database
   - Implement token refresh logic when access tokens expire
   - Use the access token when calling Google Forms API

### Option 2: Manual Access Token (Development/Testing Only)

For testing purposes, you can manually get an access token:

1. Go to [OAuth 2.0 Playground](https://developers.google.com/oauthplayground/)
2. Click settings (gear icon) → Use your own OAuth credentials
3. Enter your Client ID and Client Secret
4. Select scope: `https://www.googleapis.com/auth/forms`
5. Click "Authorize APIs"
6. Click "Exchange authorization code for tokens"
7. Copy the access token
8. In the app, manually set it in localStorage: `localStorage.setItem('lnnform_token', 'YOUR_ACCESS_TOKEN')`

⚠️ This token will expire in 1 hour. This is only for testing!

### Option 3: Use Google Service Account (Backend Only)

For automated server-side access without user interaction:

1. Create a Service Account in Google Cloud Console
2. Download the JSON key file
3. Use it in backend:
   ```javascript
   const auth = new google.auth.GoogleAuth({
     keyFile: 'path/to/service-account-key.json',
     scopes: ['https://www.googleapis.com/auth/forms'],
   });
   ```

⚠️ Service accounts can only access forms they own or have been granted access to.

## Environment Variables Needed

```env
# For OAuth2 Flow
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
GOOGLE_REDIRECT_URI=https://your-domain.com/api/oauth/callback

# For Frontend
VITE_GOOGLE_CLIENT_ID=your_client_id_here
VITE_BACKEND_URL=/api
VITE_FRONTEND_URL=https://your-domain.com
```

## Testing Without Full OAuth

If you just want to test the UI/UX without implementing full OAuth:

1. The app will work for all features except actual form creation
2. You can test the delay system, premium upgrades, and admin console
3. The form generation will fail with an authentication error (expected)

## Resources

- [Google OAuth2 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Google Forms API Guide](https://developers.google.com/forms/api/guides)
- [googleapis Node.js Library](https://github.com/googleapis/google-api-nodejs-client)
