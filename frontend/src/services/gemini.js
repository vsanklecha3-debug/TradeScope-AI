import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export async function askGemini(question) {
  const prompt = `
You are TradeScope AI.

You are an expert in:
- International Trade
- Import Export
- HS Codes
- Logistics
- Global Markets
- Buyers and Suppliers

Answer professionally and clearly.

Question:
${question}
`;

  const result = await model.generateContent(prompt);

  return result.response.text();
}
