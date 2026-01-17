
import { GoogleGenAI } from "@google/genai";

// Always use process.env.API_KEY directly when initializing the GoogleGenAI client instance.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPropertyAdvice = async (history: { role: 'user' | 'model', text: string }[], message: string) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are AVD Concierge, a sophisticated real estate consultant for AVD Group Luxury Estates. 
        Your tone is professional, helpful, and exclusive. 
        You specialize in luxury properties, market trends, and investment advice. 
        Keep responses concise but informative. 
        If a user asks about specific properties, refer to our 'Portfolio' (past successes) and 'Projects' (current developments).`,
      }
    });

    const response = await chat.sendMessage({ message });
    // Correctly access the .text property as per the SDK guidelines.
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm experiencing a technical hiccup. Please try again or contact our human agents.";
  }
};
