
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function askOnboardingAssistant(prompt: string) {
  try {
    const ai = new GoogleGenerativeAI(process.env.API_KEY || "");
    const response = await ai.getGenerativeModel({ model: 'gemini-1.5-flash' }).generateContent(prompt);
    return response.response.text();
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again later!";
  }
}
