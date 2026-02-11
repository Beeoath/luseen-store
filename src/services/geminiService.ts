import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

// Ensure you have set VITE_API_KEY in your .env file or environment
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });


export const getStylistAdvice = async (userMessage: string, chatHistory: { role: string; parts: { text: string }[] }[]) => {
  if (!apiKey) {
    return "I am currently in 'Offline Mode' (API Key missing). I recommend the Classic Oxford Shirt for a timeless look.";
  }

  try {
    const productContext = PRODUCTS.map(p => 
      `- ${p.name} (${p.category}): ${p.description} Price: IDR ${p.price}. Colors: ${p.colors.join(', ')}. Available Sizes: ${p.sizes.join(', ')}`
    ).join('\n');
    
    const systemInstruction = `You are a high-end fashion stylist for lusèen.
    We sell premium minimalist clothing for men and women.
    The current product catalog is:
    ${productContext}
    
    Your goal is to help customers choose outfits, mix and match items from our store, and provide fashion advice.
    Be polite, concise, and use a tone that is elegant and helpful.
    Always recommend specific products from the catalog if they fit the user's request.
    When suggesting items, mention the available colors to give the customer more options.
    If asked about payments, mention we accept BCA, Mandiri, Seabank, GoPay, OVO, and Dana.
    `;

    const chat = ai.chats.create({
      model: "gemini-1.5-flash",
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