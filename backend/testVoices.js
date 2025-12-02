const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;

async function testVoices() {
    console.log("Testing ElevenLabs Voices...");
    console.log("Key:", ELEVENLABS_API_KEY ? ELEVENLABS_API_KEY.substring(0, 5) + "..." : "undefined");

    try {
        const response = await axios({
            method: 'get',
            url: 'https://api.elevenlabs.io/v1/voices',
            headers: {
                'xi-api-key': ELEVENLABS_API_KEY,
            }
        });

        console.log("Voices found:", response.data.voices.length);
        console.log("First voice:", response.data.voices[0].name, response.data.voices[0].voice_id);
    } catch (error) {
        console.error('Error fetching voices:', error.message);
        if (error.response) {
            console.error('Response status:', error.response.status);
            console.error('Response data:', error.response.data);
        }
    }
}

testVoices();
