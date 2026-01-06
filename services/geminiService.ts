
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const processSupportQuery = async (query: string, channel: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a high-end e-commerce support automation system for 'Thread & Needle'. 
      Customer query from ${channel}: "${query}"`,
      config: {
        systemInstruction: `Analyze the customer query. 
        If it's about order status, returns, or simple FAQs, provide a direct, polite resolution. 
        If it's highly emotional, complex, or requires human intervention (e.g. lost package with high value), state that it is being 'escalated to a specialist'. 
        Return a JSON response with 'resolution', 'category', and 'action' (one of: 'automated', 'escalated').`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            resolution: { type: Type.STRING },
            category: { type: Type.STRING },
            action: { type: Type.STRING },
            sentiment: { type: Type.STRING }
          },
          required: ["resolution", "category", "action", "sentiment"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      resolution: "I'm sorry, I'm having trouble processing your request. Let me connect you with an agent.",
      category: "Error",
      action: "escalated",
      sentiment: "neutral"
    };
  }
};

export const generateTicketSummary = async (query: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Summarize this support query in 10 words or less: ${query}`,
    config: {
      temperature: 0.5,
    }
  });
  return response.text;
};
