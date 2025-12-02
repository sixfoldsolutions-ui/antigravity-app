const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY ? process.env.ELEVENLABS_API_KEY.trim() : '';
const VOICE_ID = '21m00Tcm4TlvDq8ikWAM'; // Rachel voice

const generateAudioStream = async (text, outputFormat = 'mp3_44100_128') => {
    try {
        const response = await axios({
            method: 'post',
            url: `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/stream?output_format=${outputFormat}`,
            headers: {
                'Accept': 'audio/mpeg',
                'xi-api-key': ELEVENLABS_API_KEY,
            },
            data: {
                text: text,
                model_id: 'eleven_turbo_v2',
                voice_settings: {
                    stability: 0.5,
                    similarity_boost: 0.5,
                }
            },
            responseType: 'stream'
        });

        return response.data;
    } catch (error) {
        console.error('Error generating audio with ElevenLabs:', error.message);
        if (error.response) {
            console.error('Response data:', error.response.data);
            console.error('Response status:', error.response.status);
        }
        console.log('Key length:', ELEVENLABS_API_KEY ? ELEVENLABS_API_KEY.length : 'undefined');
        throw error;
    }
};

module.exports = {
    generateAudioStream
};
