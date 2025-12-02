const { createClient } = require('@supabase/supabase-js');
const { createClient: createDeepgramClient } = require('@deepgram/sdk');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require('dotenv');
const fetch = require('node-fetch'); // You might need to install this if not available in your node version, or use built-in fetch in Node 18+

dotenv.config();

async function verifyIntegrations() {
    console.log("--- Verifying Integrations ---\n");

    // 1. Verify Supabase
    console.log("1. Checking Supabase...");
    try {
        const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
        // Try a simple query. If the table doesn't exist, it might error, but connection check is the goal.
        // We'll try to list buckets or just get a non-existent row to check auth.
        const { data, error } = await supabase.from('profiles').select('count', { count: 'exact', head: true });

        if (error) {
            // If error is about permissions or table missing, connection might still be okay-ish, but let's report the error.
            console.log(`⚠️ Supabase Error: ${error.message} (Check if table 'profiles' exists or if key has permissions)`);
        } else {
            console.log("✅ Supabase Connected. Connection successful.");
        }
    } catch (error) {
        console.error("❌ Supabase Connection Failed:", error.message);
    }

    // 2. Verify Deepgram
    console.log("\n2. Checking Deepgram...");
    try {
        const deepgram = createDeepgramClient(process.env.DEEPGRAM_API_KEY);
        const { result, error } = await deepgram.listen.prerecorded.transcribeUrl(
            { url: "https://static.deepgram.com/examples/interview_speech-analytics.wav" },
            { model: "nova-2", smart_format: true }
        );

        if (error) throw error;
        if (result) {
            console.log("✅ Deepgram Connected. Transcription successful.");
        }
    } catch (error) {
        console.error("❌ Deepgram Connection Failed:", error.message);
    }

    // 3. Verify Gemini
    console.log("\n3. Checking Gemini...");
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-pro-latest" });
        const result = await model.generateContent("Ping");
        const response = await result.response;
        if (response.text()) {
            console.log("✅ Gemini Connected. Response received.");
        }
    } catch (error) {
        console.error("❌ Gemini Connection Failed:", error.message);
    }

    // 4. Verify ElevenLabs
    console.log("\n4. Checking ElevenLabs...");
    try {
        const response = await fetch('https://api.elevenlabs.io/v1/user', {
            method: 'GET',
            headers: {
                'xi-api-key': process.env.ELEVENLABS_API_KEY
            }
        });

        if (response.ok) {
            const data = await response.json();
            console.log(`✅ ElevenLabs Connected. User: ${data.subscription.tier}`);
        } else {
            console.error(`❌ ElevenLabs Connection Failed: ${response.status} ${response.statusText}`);
        }
    } catch (error) {
        console.error("❌ ElevenLabs Connection Failed:", error.message);
    }
}

verifyIntegrations();
