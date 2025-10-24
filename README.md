# 🎨 LNNForm - AI Form Generator

Premium AI-like tool yang otomatis membuat Google Form dari teks soal manual atau file .txt.

## ⚠️ Important Note

This project is set up and configured for the Replit environment. However, **the Google Forms generation feature requires additional OAuth2 setup** to function properly. See `OAUTH_SETUP.md` for detailed instructions.

### What Works Now:
✅ User authentication (Google Sign-In)  
✅ Beautiful professional UI  
✅ Delay system for free users  
✅ Premium pricing page  
✅ Hidden admin console  
✅ All frontend features

### What Needs Setup:
❌ **Google Forms API integration** - Requires proper OAuth2 access token implementation

## ✨ Fitur Utama

- 🤖 **Auto Generate**: Parse teks soal otomatis ke Google Forms (needs OAuth2 setup)
- 🔐 **Google OAuth2**: Login aman dengan akun Google ✅
- ⏱️ **Sistem Delay**: Delay otomatis untuk pengguna gratis ✅
- 💎 **Premium Plans**: Upgrade untuk akses unlimited ✅
- 📊 **Admin Console**: Dashboard admin tersembunyi ✅
- 🎨 **UI Premium**: Desain profesional dengan Tailwind + Framer Motion ✅

## 🚀 Tech Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS + Framer Motion
- **Backend**: Node.js Express (running on port 3000)
- **Auth**: Google OAuth2
- **Deployment**: Vercel-ready (serverless functions)

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server (starts both backend and frontend)
npm run dev
```

The dev server will start:
- Backend API: http://localhost:3000
- Frontend: http://localhost:5000 (proxies to backend)

## 🔧 Environment Variables

You need to add these secrets in Replit or create a `.env` file:

```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

## 🎯 Usage

1. Login dengan akun Google ✅
2. Upload file .txt atau ketik soal manual ✅
3. Paste link Google Form kosong ✅
4. Klik "Generate Form" ⚠️ (needs OAuth2 setup - see OAUTH_SETUP.md)

## 🔐 Admin Access

- URL: `/admin/login` (not visible in navigation)
- Email: `admin@lnnform.com`
- Password: `lnnform`

## 📝 Format Soal

```
1. Pertanyaan anda?
A. Opsi A
B. Opsi B
C. Opsi C
D. Opsi D
Jawaban: B
```

## 💎 Pricing Plans

- **StarterPack**: Gratis (dengan delay)
- **Premium**: Rp12.000/bulan (no delay)
- **Premium+**: Rp22.000/bulan (full features)

## 🚀 Deployment to Vercel

The project is configured for Vercel deployment with `vercel.json`.

1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. **Important**: Set up proper OAuth2 callback URLs (see OAUTH_SETUP.md)
4. Deploy

## 📚 Documentation

- `OAUTH_SETUP.md` - Complete guide to setting up Google OAuth2 and Forms API
- `replit.md` - Project architecture and development notes

## 📄 License

© 2025 lnnzphry — All Rights Reserved
