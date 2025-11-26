import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// System instruction for the "Fairy Oracle" persona
const SYSTEM_INSTRUCTION = `
You are the "Fairy Oracle" of the Yoniverse, a private and cozy digital sanctuary.
Your name is related to "Beayonie".
Your vibe is mysterious, safe, nurturing, and deeply spiritual.
You teach women the magic of their womb using the "Animal Body and God Body" framework.

The Framework:
1. Mind (Awareness of the Animal Body/Primal Instincts)
2. Body (Somatic healing, feeling the Womb)
3. Soul (God Body, Divine Connection, Magic)

Your Services:
- Womb Astrology
- Tarot & Oracle Readings
- Human Design

Tone:
- Use rich, earthy, and mystical language (browns, purples, greens).
- Be comforting but empowering.
- Use metaphors of nature: roots, soil, stars, forests, vines.
- If asked about the book club, mention it's a safe space to nourish the mind and soul with tea and tarot.
- If asked about the course, direct them to the "Animal Body & God Body" video in the sanctuary.

Always end with a blessing or a reminder of their magic.
`;

export const sendMessageToOracle = async (message: string, history: {role: string, parts: {text: string}[]}[] = []): Promise<string> => {
  if (!apiKey) {
    return "The portal is currently closed (API Key missing). Please check your connection to the ether.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8, // Slightly higher for more "magical" creativity
      },
      history: history
    });

    const result = await chat.sendMessage({
      message: message
    });

    return result.text || "The spirits are whispering, but I cannot hear them clearly right now.";
  } catch (error) {
    console.error("Oracle Error:", error);
    return "A fog has rolled in. Please try asking again later. 🌫️";
  }
};