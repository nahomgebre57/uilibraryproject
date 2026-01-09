
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateComponent = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a high-quality React + Tailwind CSS component based on this description: "${prompt}". 
      Return ONLY the code block. Ensure the component is responsive, modern, and accessible. 
      Use only Tailwind classes for styling. Do not include external libraries unless standard (like Lucide).`,
      config: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      }
    });

    return response.text.replace(/```tsx|```html|```jsx|```/g, '').trim();
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Failed to generate component. Please try again.");
  }
};

export const suggestResources = async (query: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `I am looking for UI resources related to: "${query}". 
      Based on current web design trends, suggest 3 specific types of components or templates that would be useful. 
      Provide a brief reason for each. Keep it professional and inspiring.`,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to get suggestions at the moment.";
  }
};
