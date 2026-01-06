
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const sendMessageToGemini = async (message: string, history: { role: string; parts: string }[]) => {
  if (!API_KEY) return "AI services are temporarily unavailable. Please contact support.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: "You are a helpful and friendly AI assistant for Servicly AI, a premium US-based home and commercial services company. You help users book services (HVAC, Plumbing, Electrical, etc.), answer FAQs about pricing and scheduling, and explain business automation tools to business owners. Keep your tone professional yet warm.",
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't process that. Can you try again?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Something went wrong. Let me connect you to a human agent.";
  }
};
