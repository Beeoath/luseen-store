import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStylistAdvice = async (userMessage: string, chatHistory: { role: string; parts: { text: string }[] }[]) => {
  try {
    const productContext = PRODUCTS.map(p => 
      `- ${p.name} (${p.category}): ${p.description} Price: IDR ${p.price}. Available Sizes: ${p.sizes.join(', ')}`
    ).join('\n');
    
    const systemInstruction = `You are a high-end fashion stylist for lusèen.
    We sell premium minimalist clothing for men and women.
    The current product catalog is:
    ${productContext}
    
    Your goal is to help customers choose outfits, mix and match items from our store, and provide fashion advice.
    Be polite, concise, and use a tone that is elegant and helpful.
    Always recommend specific products from the catalog if they fit the user's request.
    If asked about payments, mention we accept BCA, Mandiri, Seabank, GoPay, OVO, and Dana.
    When suggesting items, you can also mention available sizes if relevant.
    `;

    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: systemInstruction,
      },
      history: chatHistory as any,
    });

    const result = await chat.sendMessage({ message: userMessage });
    return result.text;
  } catch (error) {
    console.error("Error getting AI advice:", error);
    return "I apologize, but I am currently unable to access the fashion archives. Please try again later.";
  }
};