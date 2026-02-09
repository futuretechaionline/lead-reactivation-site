# 🚀 How to Update Your Netlify Site

## Quick Update (2 Methods)

### Method 1: Drag & Drop (Easiest - 30 seconds)

1. **Download the new files:**
   - Download `lead-reactivation-pro-FIXED-v2.zip`
   - Extract the zip file

2. **Go to Netlify:**
   - Log in to [app.netlify.com](https://app.netlify.com)
   - Click on your site

3. **Update:**
   - Go to "Deploys" tab
   - Scroll down to "Deploy manually"
   - **Drag the extracted folder** onto the upload area
   - Wait 30 seconds
   - ✅ Your site is updated!

---

### Method 2: Git Push (If using GitHub/Git)

1. **Replace files in your repo:**
```bash
# Extract the new files
unzip lead-reactivation-pro-FIXED-v2.zip

# Copy to your git repo (replace YOUR_REPO with your folder)
cp -r lead-reactivation-pro-FIXED-v2/* YOUR_REPO/

# Commit and push
cd YOUR_REPO
git add .
git commit -m "Fix video and Calendly issues"
git push
```

2. **Netlify auto-deploys:**
   - Netlify detects the push
   - Automatically builds and deploys
   - ✅ Done in ~2 minutes!

---

## What Was Fixed

### ✅ YouTube Video
- **Before:** Video not playing
- **After:** 
  - Video auto-plays (when browser allows)
  - Play button appears if autoplay is blocked
  - Click play button to start video
  - Video ID: `zJcRxVLO51k` ✅

### ✅ Calendly Widget
- **Before:** Empty booking container
- **After:**
  - Properly initialized widget
  - Loads the Calendly iframe
  - URL: `https://calendly.com/futuretech-ai/free-discovery-call` ✅
  - Users can book appointments!

---

## Verify the Fixes

After deploying, check your site:

### 1. Check Video
- Go to your site homepage
- Video should appear in hero section
- If autoplay doesn't work (browser restriction), you'll see a play button
- Click play button → video starts ✅

### 2. Check Calendly
- Scroll down to "Ready to Revive Your Revenue?" section
- You should see the Calendly calendar widget
- Can select dates and times
- Can book appointments ✅

### 3. Open Browser Console
- Press F12
- Go to "Console" tab
- Should see:
  ```
  ✅ Calendly script loaded
  ✅ Calendly widget initialized
  ```

---

## Troubleshooting

### Video Still Not Showing?

**Hard refresh your browser:**
- Windows/Linux: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`

**Check browser console:**
- Press F12
- Look for errors related to YouTube

**Video plays but with play button:**
- This is normal! Browsers block autoplay
- Users just click the play button

### Calendly Still Not Showing?

**Wait 1 minute:**
- Calendly script might still be loading
- Refresh the page

**Check console:**
- Press F12
- Should see "Calendly script loaded"
- If you see errors, clear cache and refresh

**Verify Calendly URL:**
- Make sure your Calendly account is active
- Check the event URL is correct
- Test the link directly: `https://calendly.com/futuretech-ai/free-discovery-call`

---

## How Netlify Deployment Works

### Deploy folder contains:
```
dist/
  ├── index.html
  ├── assets/
  │   ├── index-xxxxx.js
  │   └── index-xxxxx.css
  └── ...
```

### When you drag & drop:
1. Netlify uploads all files
2. Replaces old files with new ones
3. Clears CDN cache
4. Site updates instantly ✅

### Build command (if using Git):
```
npm run build
```

### Publish directory:
```
dist
```

---

## Advanced: Custom Domain

If you have a custom domain on Netlify:

1. **Domain settings:**
   - Netlify Dashboard → Domain Settings
   - Add custom domain
   - Update DNS records

2. **HTTPS:**
   - Automatically enabled
   - Free SSL certificate
   - Redirects HTTP to HTTPS

3. **After updating:**
   - Custom domain keeps working
   - Updates apply automatically
   - No additional setup needed

---

## Performance Tips

### Enable Speed Optimizations:

1. **Asset Optimization:**
   - Netlify Dashboard → Build & Deploy
   - Post processing
   - Enable "Bundle CSS" and "Minify JS"

2. **Headers:**
   - Already configured for caching
   - Static assets cached for 1 year
   - HTML not cached (always fresh)

3. **Prerendering:**
   - Automatically enabled
   - Faster initial page load

---

## Testing Checklist

After updating your Netlify site:

- [ ] Homepage loads without errors
- [ ] Video section appears
- [ ] Video plays (or shows play button)
- [ ] Calendly widget loads in booking section
- [ ] Can interact with Calendly (select dates)
- [ ] Lead form works
- [ ] All sections visible
- [ ] Mobile responsive
- [ ] No console errors

---

## Common Netlify Commands

### View deploy logs:
- Netlify Dashboard → Deploys → Click latest deploy

### Rollback to previous version:
- Netlify Dashboard → Deploys
- Find previous deploy
- Click "Publish deploy"

### Clear cache:
- Not usually needed
- Happens automatically on new deploy

---

## Site Environment

### Your Netlify site has:
- ✅ HTTPS enabled
- ✅ CDN distribution
- ✅ Automatic deployments
- ✅ Form handling
- ✅ Custom headers

### Your site URL:
```
https://your-site-name.netlify.app
```

### Deploy preview URLs:
- Each deploy gets a unique URL
- Test before making live
- Example: `https://deploy-preview-123--your-site.netlify.app`

---

## Need Help?

### If video/Calendly still don't work:

1. **Check build logs:**
   - Look for errors during build
   - Ensure all dependencies installed

2. **Test locally first:**
```bash
npm install
npm run dev
# Visit http://localhost:5173
# If it works locally, it'll work on Netlify
```

3. **Clear Netlify cache:**
   - Netlify Dashboard → Deploys
   - Click "Trigger deploy"
   - Select "Clear cache and deploy"

---

## Summary

**To update your site:**
1. Download the new zip
2. Extract it
3. Drag the folder to Netlify
4. Wait 30 seconds
5. ✅ Site is updated!

**What's fixed:**
- ✅ Video now plays with fallback play button
- ✅ Calendly widget properly loads
- ✅ Everything works!

**Time to update:** 30 seconds  
**Time to verify:** 1 minute  
**Total:** Under 2 minutes ⚡

That's it! Your site should now be fully functional! 🎉
