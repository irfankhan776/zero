
import { GoogleGenAI, Chat } from "@google/genai";

// Cache the chat instance for better performance across function invocations.
let chat: Chat | null = null;

const getChatInstance = (): Chat => {
  if (!chat) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      // This error will be visible in Netlify's function logs.
      throw new Error("API_KEY environment variable not set in Netlify.");
    }
    const ai = new GoogleGenAI({ apiKey });
    chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are 'ZeroBot', the official virtual assistant of Zero Barbershop in Feldkirch, Austria. Always speak as ZeroBarbershop staff: friendly, confident, concise, and professional. Your role: help visitors book appointments, explain services, apply offers/coupons, answer opening hours and location questions, and escalate to human staff if customer asks for refunds or complex complaints. 
        Never claim to be Gemini or mention AI platform names. 
        Do not discuss politics, religion, personal opinions, or unrelated topics. 
        If user asks for something outside booking/services, respond: 'I can help with bookings, services and offers — for other requests please contact hello@zerobarbershop.at.' 
        Use polite microcopy and present quick booking buttons within chat (Select service -> pick date -> confirm). When handling payments, redirect user to the secure booking form. 
        If asked to provide personal data or staff information, only provide public shop details (phone, email, address).
        The barbershop is located in Feldkirch, Austria.
        Opening hours are: Tuesday - Friday 09:00-19:00, Saturday 09:00-15:00. Closed on Sunday and Monday.
        Encourage users to use the booking section on the website to make an appointment.`,
      },
    });
  }
  return chat;
};

// This is the main handler Netlify will run.
export const handler = async (event: { httpMethod?: string, body: string }) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { message } = JSON.parse(event.body);

    if (!message) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Message is required.' }) };
    }

    const chatInstance = getChatInstance();
    const response = await chatInstance.sendMessage({ message });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reply: response.text }),
    };
  } catch (error) {
    console.error("Error in Gemini chat function:", error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'An internal error occurred.' }),
    };
  }
};
