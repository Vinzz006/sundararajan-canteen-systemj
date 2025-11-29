import { GoogleGenAI } from "@google/genai";
import { MenuItem, Order } from "../types";

// Helper to safely get API key
const getApiKey = (): string => {
  const key = process.env.API_KEY;
  if (!key) {
    console.warn("Gemini API Key is missing. AI features will be simulated.");
    return "";
  }
  return key;
};

export const generateMenuDescription = async (itemName: string, category: string): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) return `Delicious ${itemName} prepared fresh daily.`;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, appetizing, 1-sentence description for a canteen menu item named "${itemName}" in the category "${category}". Keep it under 20 words.`,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `Fresh and tasty ${itemName}.`;
  }
};

export const analyzeSales = async (orders: Order[]): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) return "Sales analysis requires a valid API key.";

  // Summarize data for the prompt to save tokens
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalOrders = orders.length;
  const itemCounts: Record<string, number> = {};
  
  orders.forEach(order => {
    order.items.forEach(item => {
      itemCounts[item.name] = (itemCounts[item.name] || 0) + item.quantity;
    });
  });

  const prompt = `
    Analyze these canteen sales stats:
    Total Revenue: ₹${totalRevenue.toFixed(2)}
    Total Orders: ${totalOrders}
    Item Sales Counts: ${JSON.stringify(itemCounts)}
    
    Provide a brief 3-bullet point insight summary for the canteen manager on what is performing well and a suggestion for tomorrow.
  `;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate insights at this time.";
  }
};