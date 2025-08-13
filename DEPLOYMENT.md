# Deployment Guide for ElevenLabs Conversational AI

## 🚀 Quick Deploy Options

### Option 1: Vercel (Recommended for Demos)

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```

**Step 3: Set Environment Variables**
- Go to your Vercel dashboard
- Navigate to Settings > Environment Variables
- Add:
  - `VITE_ELEVENLABS_API_KEY` = your_api_key
  - `VITE_VOICE_AGENT_ID` = your_agent_id
  - `VITE_USER_ID` = user_123

### Option 2: Netlify

**Step 1: Build the project**
```bash
npm run build
```

**Step 2: Deploy to Netlify**
- Drag and drop the `dist` folder to Netlify
- Or use Netlify CLI: `netlify deploy --prod`

**Step 3: Set Environment Variables**
- In Netlify dashboard: Site settings > Environment variables

### Option 3: GitHub Pages

**Step 1: Create GitHub repository**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/elevenlabs-conversational-ai.git
git push -u origin main
```

**Step 2: Enable GitHub Pages**
- Go to repository Settings > Pages
- Source: Deploy from branch
- Branch: main, folder: / (root)

**Step 3: Set Environment Variables**
- Use GitHub Secrets for sensitive data
- Or use a backend service for API calls

### Option 4: Firebase Hosting

**Step 1: Install Firebase CLI**
```bash
npm install -g firebase-tools
```

**Step 2: Initialize Firebase**
```bash
firebase login
firebase init hosting
```

**Step 3: Deploy**
```bash
npm run build
firebase deploy
```

## 🔧 Build for Production

```bash
# Build the project
npm run build

# Preview the build
npm run preview
```

## 🌐 Demo URLs

After deployment, you'll get a URL like:
- Vercel: `https://your-app.vercel.app`
- Netlify: `https://your-app.netlify.app`
- GitHub Pages: `https://yourusername.github.io/elevenlabs-conversational-ai`

## 📱 Demo Preparation

### Before the Demo:
1. **Test the deployment** - Make sure everything works
2. **Prepare your script** - What you'll say during the demo
3. **Check microphone** - Ensure it works on the demo machine
4. **Have backup plan** - In case of technical issues

### During the Demo:
1. **Open the URL** - Show the beautiful interface
2. **Explain the features** - Point out the design elements
3. **Start conversation** - Demonstrate voice interaction
4. **Show status indicators** - Highlight the real-time feedback
5. **End gracefully** - Stop the conversation properly

## 🔒 Security Notes

- **Never commit API keys** to public repositories
- **Use environment variables** for sensitive data
- **Consider rate limiting** for production use
- **Monitor usage** to avoid unexpected costs

## 🎯 Demo Tips

1. **Practice beforehand** - Test the full flow
2. **Have good audio** - Use a quality microphone
3. **Prepare questions** - Have specific things to ask the AI
4. **Show the code** - Highlight the clean, professional implementation
5. **Explain the tech stack** - Vite, ElevenLabs, modern JavaScript

## 🚨 Troubleshooting

### Common Issues:
- **CORS errors**: Make sure your domain is allowed
- **Microphone not working**: Check browser permissions
- **API errors**: Verify environment variables are set
- **Build failures**: Check for syntax errors in code

### Quick Fixes:
- Clear browser cache
- Check browser console for errors
- Verify API key is valid
- Test with different browsers
