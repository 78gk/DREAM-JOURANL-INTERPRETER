
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function interpretDream(dreamText: string): Promise<string> {
  const prompt = `
    You are an expert dream interpreter with deep knowledge of psychology, symbolism, and mythology. 
    Analyze the following dream description. Provide a thoughtful and insightful interpretation, breaking down the key symbols and themes. 
    Consider the emotions described and the overall narrative of the dream. Structure your response in clear, easy-to-read paragraphs with markdown for formatting (like headings and bullet points). Do not provide medical or psychiatric advice.

    Dream Description:
    ---
    ${dreamText}
    ---

    Interpretation:
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error interpreting dream with Gemini API:", error);
    throw new Error("Failed to get interpretation from Gemini API.");
  }
}
