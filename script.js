import { Conversation } from '@elevenlabs/client';

// Configuration - these will be loaded from environment variables
const config = {
    apiKey: import.meta.env.VITE_ELEVENLABS_API_KEY,
    agentId: import.meta.env.VITE_VOICE_AGENT_ID || 'YOUR_AGENT_ID',
    userId: import.meta.env.VITE_USER_ID || 'user_123'
};

// Check if API key is configured
if (!config.apiKey) {
    console.warn('⚠️ ElevenLabs API key not found. Please add VITE_ELEVENLABS_API_KEY to your .env file');
}

const startButton = document.getElementById('startButton');
const stopButton = document.getElementById('stopButton');
const connectionStatus = document.getElementById('connectionStatus');
const agentStatus = document.getElementById('agentStatus');
const statusIndicator = document.getElementById('statusIndicator');

let conversation;

async function startConversation() {
    try {
        // Request microphone permission
        await navigator.mediaDevices.getUserMedia({ audio: true });

        // Check if API key is configured
        if (!config.apiKey) {
            throw new Error('ElevenLabs API key not found. Please add VITE_ELEVENLABS_API_KEY to your .env file');
        }
        
        // Start the conversation
        conversation = await Conversation.startSession({
            agentId: config.agentId,
            onConnect: () => {
                connectionStatus.textContent = 'Connected';
                statusIndicator.className = 'status-indicator connected';
                startButton.disabled = true;
                stopButton.disabled = false;
            },
            onDisconnect: () => {
                connectionStatus.textContent = 'Disconnected';
                statusIndicator.className = 'status-indicator';
                startButton.disabled = false;
                stopButton.disabled = true;
            },
            onError: (error) => {
                console.error('Error:', error);
            },
            onModeChange: (mode) => {
                agentStatus.textContent = mode.mode === 'speaking' ? 'speaking' : 'listening';
            },
        });
    } catch (error) {
        console.error('Failed to start conversation:', error);
    }
}

async function stopConversation() {
    if (conversation) {
        await conversation.endSession();
        conversation = null;
    }
}

startButton.addEventListener('click', startConversation);
stopButton.addEventListener('click', stopConversation);
