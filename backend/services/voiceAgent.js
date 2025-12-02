const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require('dotenv');

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro-latest" });

const generateResponse = async (transcript, memories, goals, tone) => {
    // Construct system prompt based on goals and tone
    const systemPrompt = `
    You are an accountability partner.
    Your goal is: ${goals.map(g => g.description).join(', ')}.
    Your tone should be: ${tone || 'Supportive'}.
    
    Recent memories:
    ${memories.map(m => `- ${m.last_call_summary} (Sentiment: ${m.sentiment})`).join('\n')}
    
    The user just said: "${transcript}"
    
    Analyze the user's progress and mood.
    Respond concisely (max 2-3 sentences).
    Ask a follow-up question if needed.
    `;

    try {
        const result = await model.generateContent(systemPrompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Error generating response with Gemini:", error);
        return "I'm having trouble connecting right now. Can you say that again?";
    }
};

const analyzeCall = async (transcript) => {
    const systemPrompt = `
    Analyze the following call transcript and extract:
    - Sentiment (Positive, Neutral, Negative)
    - Achievements (List)
    - Struggles (List)
    - Summary (1 sentence)
    
    Transcript: "${transcript}"
    
    Return JSON format.
    `;

    try {
        // Use a model that supports JSON mode if available, or just prompt engineering
        const result = await model.generateContent(systemPrompt);
        const response = await result.response;
        const text = response.text();

        // Basic cleanup to ensure JSON parsing works (Gemini might wrap in markdown code blocks)
        const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(jsonString);
    } catch (error) {
        console.error("Error analyzing call with Gemini:", error);
        return {
            Sentiment: "Neutral",
            Achievements: [],
            Struggles: [],
            Summary: "Error analyzing call."
        };
    }
}

module.exports = {
    generateResponse,
    analyzeCall
};
