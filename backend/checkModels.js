const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require('dotenv');

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
    try {
        // This method might not be directly exposed on the helper, 
        // but let's try a simple generation with a very standard model name first
        // or just try 'gemini-1.5-flash-latest' or similar.
        // Actually, the error message suggested calling ListModels.
        // The Node SDK doesn't have a direct listModels method on the main class easily accessible in all versions.
        // Let's try to use a known working model name 'gemini-1.5-flash-001' or 'gemini-1.0-pro'.

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("Hello");
        console.log("gemini-1.5-flash works:", await result.response.text());
    } catch (error) {
        console.log("gemini-1.5-flash failed");
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const result = await model.generateContent("Hello");
        console.log("gemini-pro works:", await result.response.text());
    } catch (error) {
        console.log("gemini-pro failed");
    }
}

listModels();
