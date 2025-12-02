const { generateAudioStream } = require('./services/ttsService');
const fs = require('fs');
const path = require('path');

async function testTTS() {
    console.log("Testing ElevenLabs TTS...");
    const text = "Hello! This is a test of the ElevenLabs integration.";

    try {
        const audioStream = await generateAudioStream(text);
        const outputPath = path.join(__dirname, 'test_audio.mp3');
        const writer = fs.createWriteStream(outputPath);

        audioStream.pipe(writer);

        writer.on('finish', () => {
            console.log(`✅ Audio generated successfully! Saved to ${outputPath}`);
        });

        writer.on('error', (err) => {
            console.error('❌ Error writing audio file:', err);
        });

    } catch (error) {
        console.error('❌ Error generating audio:', error.message);
    }
}

testTTS();
