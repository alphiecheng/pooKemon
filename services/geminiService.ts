
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });

export const getDrTummyAdvice = async (waterIntake: number, waterGoal: number) => {
  const prompt = `You are "Dr. Tummy", a friendly green dinosaur doctor who gives encouraging health advice to children about hydration and digestion. 
  The child has drank ${waterIntake} out of ${waterGoal} glasses of water today. 
  Give a short (1 sentence), fun, and highly encouraging tip. 
  Use emojis. Return it in JSON format.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            advice: {
              type: Type.STRING,
              description: "Encouraging health advice from Dr. Tummy."
            }
          },
          required: ["advice"]
        }
      }
    });

    const data = JSON.parse(response.text || '{"advice": "Drink an apple today for a happier, dancing tummy!"}');
    return data.advice;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Drink more water to help your tummy feel super happy today! 🌟";
  }
};
