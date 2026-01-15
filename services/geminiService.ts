
import { GoogleGenAI, Type } from "@google/genai";

export const getFlavorRecommendation = async (mood: string, occasion: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest a dessert recommendation for someone feeling "${mood}" during a "${occasion}". Give me a dessert type and a specific flavor profile.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendation: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            suggestedCategory: { type: Type.STRING, description: "One of: Desserts, Ice Cream, Chocolate" }
          },
          required: ["recommendation", "reasoning", "suggestedCategory"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
