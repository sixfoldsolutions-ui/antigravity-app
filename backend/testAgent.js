const { generateResponse, analyzeCall } = require('./services/voiceAgent');

async function testAgent() {
    console.log("Testing Gemini Integration...");

    const transcript = "I managed to finish the project proposal today, but I'm feeling really tired.";
    const memories = [
        { last_call_summary: "User was stressed about a deadline.", sentiment: "Negative" }
    ];
    const goals = [
        { description: "Complete project proposal by Friday." }
    ];

    console.log("\n--- Testing Response Generation ---");
    try {
        const response = await generateResponse(transcript, memories, goals, 'Supportive');
        console.log("Agent Response:", response);
    } catch (error) {
        console.error("Error generating response:", error);
    }

    console.log("\n--- Testing Call Analysis ---");
    try {
        const analysis = await analyzeCall(transcript);
        console.log("Call Analysis:", analysis);
    } catch (error) {
        console.error("Error analyzing call:", error);
    }
}

testAgent();
