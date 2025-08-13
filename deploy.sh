#!/bin/bash

echo "🚀 Deploying ElevenLabs Conversational AI..."

# Build the project
echo "📦 Building project..."
npm run build

# Deploy to Vercel
echo "🌐 Deploying to Vercel..."
npx vercel --prod

echo "✅ Deployment complete!"
echo "📝 Don't forget to set your environment variables in the Vercel dashboard:"
echo "   - VITE_ELEVENLABS_API_KEY"
echo "   - VITE_VOICE_AGENT_ID"
echo "   - VITE_USER_ID"
