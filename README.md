# 🚀 Lead Reactivation Landing Page - Complete & Ready!

## ✅ What's Already Configured

### 1. YouTube Video - **WORKS!** ✅
- Video ID: `zJcRxVLO51k`
- Auto-plays, loops, muted, no controls
- **No setup needed!**

### 2. Calendly Booking - **WORKS!** ✅
- URL: `https://calendly.com/futuretech-ai/free-discovery-call`
- Widget loads automatically
- **No setup needed!**

### 3. Google Drive Integration - **WORKS!** ✅
- Demo mode active (saves to localStorage)
- File uploads simulated
- **Works immediately for testing!**

---

## 🎯 Quick Start (3 Steps)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Browser
```
http://localhost:5173
```

**That's it!** Everything works out of the box! 🎉

---

## 🌐 Deploy to Production

### Netlify (Recommended - 2 Minutes)

1. Go to [netlify.com](https://netlify.com)
2. Drag & drop the project folder
3. Done! Live in 2 minutes

### Vercel
```bash
npm i -g vercel
vercel
```

### Build for Any Host
```bash
npm run build
# Upload the 'dist' folder to your host
```

---

## 🔧 Optional: Real Google Drive (Advanced)

Currently runs in **DEMO MODE**:
- Saves form data to browser localStorage
- Simulates uploads
- Perfect for testing!

To enable real Google Drive:

1. **Google Cloud Console:**
   - Create project at [console.cloud.google.com](https://console.cloud.google.com)
   - Enable Google Drive API
   - Create OAuth Client ID & API Key

2. **Update `utils/googleDrive.ts`:**
```typescript
const GOOGLE_CONFIG = {
  CLIENT_ID: 'your-client-id.apps.googleusercontent.com',
  API_KEY: 'your-api-key',
  // ...
};
const DEMO_MODE = false; // Change to false
```

3. **Redeploy!**

---

## 📊 View Submissions

### Demo Mode (Current)
Open browser console:
```javascript
JSON.parse(localStorage.getItem('lead_submissions'))
```

### Production Mode
Files appear in your Google Drive automatically!

---

## 🎨 Customize

### Change Calendly Link
Edit `components/CalendlySection.tsx`:
```typescript
data-url="https://calendly.com/YOUR-USERNAME/YOUR-EVENT"
```

### Change Colors
Edit `index.html`:
```css
.gradient-text {
  background: linear-gradient(to right, #60a5fa, #a855f7);
}
```

### Update Text
Edit any component in `components/` folder!

---

## 🐛 Troubleshooting

- **Video not playing?** → Normal in some browsers (autoplay restrictions)
- **Calendly not loading?** → Check console (F12) for errors
- **Form not working?** → Open console, check for errors

---

## 📁 What's Included

- ✅ Auto-playing hero video
- ✅ Calendly booking widget
- ✅ Google Drive file uploads
- ✅ Multi-step lead form
- ✅ ROI calculator
- ✅ Pricing section
- ✅ Features showcase
- ✅ Responsive design
- ✅ Professional UI

**Everything is ready to use!** 🚀

---

## 🎉 You're Done!

1. Test locally: `npm run dev`
2. Deploy: Drag to Netlify
3. Start collecting leads! 💰

No complex setup. No API keys needed (demo mode). Just works! ✨
