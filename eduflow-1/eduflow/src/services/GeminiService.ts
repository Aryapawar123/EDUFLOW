
import { GoogleGenAI } from "@google/genai";

export async function askOnboardingAssistant(prompt: string) {
  try {
    // Guidelines: Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are StudentCmd Onboarding Assistant. Help users understand how our platform simplifies university onboarding. Be professional, helpful, and concise.",
        temperature: 0.7,
      },
    });
    // Guidelines: response.text is a property, not a method.
    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again later!";
  }
}
