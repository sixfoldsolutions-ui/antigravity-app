const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { createClient } = require('@supabase/supabase-js');
const { createServer } = require('http');
const { WebSocketServer } = require('ws');
const { createClient: createDeepgramClient } = require('@deepgram/sdk');
const { generateResponse, analyzeCall } = require('./services/voiceAgent');
const { getMemories, addMemory, getGoals, upsertUser, createGoal, getDashboardStats } = require('./services/memoryService');
const { generateAudioStream } = require('./services/ttsService');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Handle form data for Twilio webhooks

const server = createServer(app);
const wss = new WebSocketServer({ server });

// Twilio Webhook Route
app.post('/incoming', (req, res) => {
    res.type('text/xml');
    res.send(`
    <Response>
      <Connect>
        <Stream url="wss://${req.headers.host}/twilio" />
      </Connect>
    </Response>
  `);
});

const deepgram = createDeepgramClient(process.env.DEEPGRAM_API_KEY);

// WebSocket for Voice Flow
wss.on('connection', (ws, req) => {
    const url = req.url;

    if (url.includes('/twilio')) {
        handleTwilioConnection(ws);
    } else {
        handleBrowserConnection(ws, req);
    }
});

function handleBrowserConnection(ws, req) {
    console.log('Client connected to voice flow (Browser)');
    let transcriptBuffer = '';

    const urlParams = new URLSearchParams(req.url.split('?')[1]);
    const userId = urlParams.get('userId') || 'test-user-id';
    console.log(`User connected: ${userId}`);

    // Setup Deepgram Live Client
    const deepgramLive = deepgram.listen.live({
        model: 'nova-2',
        smart_format: true,
        interim_results: true,
        encoding: 'linear16',
        sample_rate: 16000,
    });

    deepgramLive.on('open', () => {
        console.log('Deepgram connection opened');
    });

    deepgramLive.on('transcriptReceived', (message) => {
        const data = JSON.parse(message);
        const transcript = data.channel.alternatives[0].transcript;
        if (data.is_final && transcript) {
            console.log('User said:', transcript);
            transcriptBuffer += transcript + ' ';
            handleTurn(ws, userId, transcript, 'browser');
        }
    });

    ws.on('message', (message) => {
        // Assuming message is binary audio data
        if (deepgramLive.getReadyState() === 1) {
            deepgramLive.send(message);
        }
    });

    ws.on('close', async () => {
        console.log('Client disconnected');
        deepgramLive.finish();
        // Analyze call and save memory
        if (transcriptBuffer) {
            const analysis = await analyzeCall(transcriptBuffer);
            await addMemory(userId, {
                transcript: transcriptBuffer,
                sentiment: analysis.Sentiment,
                achievements: analysis.Achievements,
                struggles: analysis.Struggles,
                last_call_summary: analysis.Summary,
                goal_snapshot: 'Goal Snapshot Placeholder'
            });
            console.log('Memory saved');
        }
    });
}

function handleTwilioConnection(ws) {
    console.log('Twilio Media Stream connected');
    let streamSid = null;
    let transcriptBuffer = '';
    const userId = 'phone-user'; // TODO: Map phone number to user ID

    const deepgramLive = deepgram.listen.live({
        model: 'nova-2',
        smart_format: true,
        interim_results: true,
        encoding: 'mulaw',
        sample_rate: 8000,
    });

    deepgramLive.on('open', () => console.log('Deepgram (Twilio) opened'));

    deepgramLive.on('transcriptReceived', (message) => {
        const data = JSON.parse(message);
        const transcript = data.channel.alternatives[0].transcript;
        if (data.is_final && transcript) {
            console.log('Phone User said:', transcript);
            transcriptBuffer += transcript + ' ';
            handleTurn(ws, userId, transcript, 'twilio', streamSid);
        }
    });

    ws.on('message', (message) => {
        const msg = JSON.parse(message);
        switch (msg.event) {
            case 'connected':
                console.log('Twilio: Connected event');
                break;
            case 'start':
                console.log('Twilio: Start event');
                streamSid = msg.start.streamSid;
                break;
            case 'media':
                if (deepgramLive.getReadyState() === 1) {
                    const payload = Buffer.from(msg.media.payload, 'base64');
                    deepgramLive.send(payload);
                }
                break;
            case 'stop':
                console.log('Twilio: Stop event');
                ws.close();
                break;
        }
    });

    ws.on('close', () => {
        console.log('Twilio connection closed');
        deepgramLive.finish();
    });
}

app.post('/start-call', async (req, res) => {
    const { userId } = req.body;
    console.log(`Initiating call for user ${userId}`);
    // Logic to trigger outbound call via Twilio or similar would go here
    res.json({ message: 'Call initiated' });
});

app.post('/api/user', async (req, res) => {
    try {
        const { userId, ...userData } = req.body;
        const user = await upsertUser(userId, userData);
        res.json(user);
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/goals', async (req, res) => {
    try {
        const { userId, ...goalData } = req.body;
        const goal = await createGoal(userId, goalData);
        res.json(goal);
    } catch (error) {
        console.error('Error creating goal:', error);
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/dashboard/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const stats = await getDashboardStats(userId);
        res.json(stats);
    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        res.status(500).json({ error: error.message });
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
