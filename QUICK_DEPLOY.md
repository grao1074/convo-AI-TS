# 🚀 Quick Deployment Guide

## Option 1: Netlify (Recommended - No Login Required)

### Step 1: Build Your App
```bash
npm run build
```

### Step 2: Deploy to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click "Sign up" (free account)
3. Click "Add new site" → "Deploy manually"
4. Drag and drop the `dist` folder to the deployment area
5. Your site will be live in seconds!

### Step 3: Set Environment Variables
1. Go to Site settings → Environment variables
2. Add these variables:
   - `VITE_ELEVENLABS_API_KEY` = your_api_key
   - `VITE_VOICE_AGENT_ID` = your_agent_id
   - `VITE_USER_ID` = user_123

## Option 2: GitHub Pages (Free)

### Step 1: Create GitHub Repository
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/elevenlabs-conversational-ai.git
git push -u origin main
```

### Step 2: Enable GitHub Pages
1. Go to repository Settings → Pages
2. Source: Deploy from branch
3. Branch: main, folder: / (root)
4. Save

## Option 3: Vercel (After Login)

### Step 1: Login to Vercel
```bash
npx vercel login
```

### Step 2: Deploy
```bash
npx vercel --prod
```

## 🎯 Demo URL
After deployment, you'll get a URL like:
- Netlify: `https://your-app-name.netlify.app`
- GitHub Pages: `https://yourusername.github.io/elevenlabs-conversational-ai`
- Vercel: `https://your-app.vercel.app`

## 📱 Demo Preparation
1. Test the deployed app
2. Prepare your demo script
3. Have a good microphone ready
4. Practice the conversation flow

## 🔧 Troubleshooting
- If environment variables don't work, check the hosting platform's documentation
- For microphone issues, ensure HTTPS is enabled
- For API errors, verify your credentials are correct
