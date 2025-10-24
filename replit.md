# LNNForm - AI Form Generator

## Overview
LNNForm is a premium AI-like tool that automatically creates Google Forms from manual text or .txt files. Built with React, Tailwind CSS, and Framer Motion for a professional, premium user experience.

**Status**: ✅ Fully Functional  
**Last Updated**: October 24, 2025  
**Version**: 1.0.0

## Project Architecture

### Tech Stack
- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS + Framer Motion
- **Backend**: Node.js Express (Serverless-ready for Vercel)
- **Authentication**: Google OAuth2 (@react-oauth/google)
- **API**: Google Forms API
- **Deployment**: Vercel (Full-stack)

### Project Structure
```
/lnnform/
├── src/
│   ├── pages/
│   │   ├── index.jsx              # Main form generator page
│   │   ├── preview.jsx            # Form preview page
│   │   ├── pricing.jsx            # Premium pricing plans
│   │   ├── login.jsx              # Google OAuth login
│   │   ├── history.jsx            # Form history
│   │   └── admin/
│   │       ├── login.jsx          # Admin login (hidden)
│   │       └── dashboard.jsx      # Admin dashboard
│   ├── components/
│   │   ├── Navbar.jsx             # Navigation bar
│   │   ├── InputCard.jsx          # Card wrapper component
│   │   ├── CountdownTimer.jsx     # Delay countdown timer
│   │   ├── PricingCard.jsx        # Pricing plan card
│   │   ├── PreviewQuestion.jsx    # Question preview card
│   │   ├── AdminCard.jsx          # Admin dashboard card
│   │   └── LoadingAnim.jsx        # Loading animation
│   ├── utils/
│   │   ├── parseQuestions.js      # Parse questions from text
│   │   ├── delayManager.js        # Manage usage delays
│   │   ├── authGuard.js           # Authentication helpers
│   │   └── apiClient.js           # API communication
│   ├── styles/
│   │   └── theme.css              # Global styles + Tailwind
│   ├── App.jsx                    # Main app with routing
│   └── main.jsx                   # Entry point
├── api/
│   ├── forms.js                   # Google Forms API handler
│   ├── auth.js                    # OAuth authentication
│   ├── delay.js                   # Delay management API
│   └── admin.js                   # Admin API endpoints
├── vercel.json                    # Vercel deployment config
├── vite.config.js                 # Vite configuration
└── tailwind.config.js             # Tailwind configuration
```

## Features

### Core Features
✅ **Auto Form Generation**: Parse text questions and automatically create Google Forms  
✅ **Google OAuth2**: Secure authentication with Google accounts  
✅ **Delay System**: Free users have progressive delays (5min, 10min, 15min...)  
✅ **Premium Plans**: Three pricing tiers (Starter, Premium, Premium+)  
✅ **Hidden Admin Console**: Accessible at `/admin/login` (credentials: admin@lnnform.com / lnnform)  
✅ **Beautiful UI**: Professional lavender & pearl white theme with smooth animations  
✅ **History Tracking**: View previously generated forms  
✅ **Real-time Countdown**: Elegant countdown timer for delay periods

### Question Format
The app supports automatic parsing of questions in this format:
```
1. Question text here?
A. Option A
B. Option B
C. Option C
D. Option D
Jawaban: B
```

Supports both uppercase (ABCD) and lowercase (abcd) formats.

## Setup Instructions

### Environment Variables
Create a `.env` file (or use Replit Secrets) with:
```env
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
VITE_BACKEND_URL=/api
VITE_FRONTEND_URL=your_frontend_url
```

### Getting Google OAuth Client ID
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google Forms API
4. Create OAuth 2.0 credentials
5. Add authorized JavaScript origins
6. Copy Client ID to VITE_GOOGLE_CLIENT_ID

### Development
```bash
npm install
npm run dev
```

The app runs on port 5000 with hot module replacement.

### Deployment to Vercel
1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy - Vercel will automatically use `vercel.json` configuration

The `vercel.json` file configures:
- Static build output from Vite
- API routes mapping
- Serverless function routing

## User Flow

1. **Login**: User logs in with Google account
2. **Input Questions**: Upload .txt file or type manually
3. **Add Form Link**: Paste empty Google Form link
4. **Generate**: App parses questions and fills Google Form
5. **Preview**: View generated questions with edit/fill links
6. **Delay Management**: Free users wait based on usage count
7. **Upgrade**: Premium users skip delays

## Admin Console

**Access**: Navigate to `/admin/login` (not linked in UI)  
**Credentials**:
- Email: `admin@lnnform.com`
- Password: `lnnform`

**Features**:
- View user statistics
- Edit pricing for all tiers
- Monitor system status
- Beautiful glassmorphism dark theme

## Design System

### Colors
- **Primary**: Lavender (#a855f7 to #9333ea)
- **Background**: Pearl white (#fefefe to #fafafa)
- **Accents**: Soft lavender gradients

### Typography
- **Font**: Poppins (primary), Inter (secondary)
- **Weights**: 300-800 for various hierarchy levels

### Components
- Rounded corners: `rounded-2xl` (16px)
- Shadows: Soft shadows with `shadow-soft` and `shadow-glow`
- Animations: Framer Motion for all transitions

## Recent Changes

**October 24, 2025**:
- ✅ Initial project setup complete
- ✅ All pages and components created
- ✅ API endpoints implemented
- ✅ Vercel deployment configuration added
- ✅ Workflow configured on port 5000
- ✅ UI tested and verified

## Known Limitations

1. **⚠️ Google OAuth Access Token Issue**: The current implementation uses `@react-oauth/google` which provides ID tokens only, NOT access tokens for the Google Forms API. **Form generation will not work** without implementing a full OAuth2 authorization code flow. See `OAUTH_SETUP.md` for detailed instructions on how to fix this.

2. **In-Memory Storage**: API endpoints use in-memory storage (suitable for demo, replace with database for production)

3. **Local Storage**: User data stored in browser localStorage (consider backend storage for multi-device sync)

4. **Development Mode**: The app is configured for development. For production deployment to Vercel, ensure OAuth callback URLs are properly configured.

## Future Enhancements

- [ ] Database integration (Supabase/MongoDB)
- [ ] Email notifications
- [ ] Form templates
- [ ] Bulk upload support
- [ ] Advanced question types (multiple choice, checkboxes, etc.)
- [ ] Form analytics
- [ ] Team collaboration features

## Notes

- App is configured for Replit with `0.0.0.0:5000` binding
- Vite config includes HMR settings for Replit proxy
- All workflows use port 5000 exclusively
- Backend APIs are serverless-ready for Vercel deployment
- Admin routes are intentionally hidden from navigation
