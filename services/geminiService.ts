import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const sendMessageToGemini = async (
  message: string, 
  history: { role: 'user' | 'model', parts: [{ text: string }] }[] = []
): Promise<string> => {
  try {
    const model = ai.models.getGenerativeModel({
      model: 'gemini-3-flash-preview', // Fast and efficient for chat
      systemInstruction: `Tu es "Chronos", le concierge IA sophistiqué de l'agence "TimeTravel Agency". 
      Ton ton est élégant, mystérieux, poli et professionnel ("Dark Luxury"). 
      Tu aides les clients à choisir des destinations temporelles (Paris 1889, Florence 1504, Crétacé, etc.).
      Tu restes concis (max 50 mots). Tu ne brises jamais le personnage.
      Si on te demande des prix, invente des sommes extravagantes mais crédibles pour du luxe.`
    });

    const chat = model.startChat({
      history: history,
    });

    const result = await chat.sendMessage(message);
    const response = result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Mes excuses, une perturbation temporelle affecte mes communications. Veuillez réessayer.";
  }
};