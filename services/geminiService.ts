
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateRitual = async (mood: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Design a high-fashion, philosophical digital ritual for someone feeling "${mood}". 
      Write it in the style of a luxury lifestyle magazine (e.g., Kinfolk or Cereal). 
      Keep it brief (max 100 words). Use evocative, sensory language.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            ritual: { type: Type.STRING },
            sensoryElement: { type: Type.STRING, description: "One tactile object associated with the ritual" }
          },
          required: ["title", "ritual", "sensoryElement"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      title: "The Quiet Arrival",
      ritual: "Light a single match and watch the flame consume the wood until it reaches the edge of visibility. Exhale the heat of the day into the cooling charcoal air.",
      sensoryElement: "Smoldering Cedar"
    };
  }
};
