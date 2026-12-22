import "dotenv/config";
import ai from "../src/ai/aiService";

async function testConnection() {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Say only: Google AI Connected Successfully!",
        });

        console.log(response.text);
    } catch (error) {
        console.error("Connection failed:");
        console.error(error);
    }
}

testConnection();