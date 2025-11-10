
import { GoogleGenAI, Modality } from "@google/genai";

export const generateSpeechFromText = async (text: string): Promise<string | null> => {
  if (!process.env.API_KEY) {
    throw new Error("API key is not configured. Please set the API_KEY environment variable.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            // A voice suitable for storytelling. Other options: Puck, Charon, Kore, Fenrir
            prebuiltVoiceConfig: { voiceName: 'Kore' }, 
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    
    if (!base64Audio) {
      console.error("No audio data in API response:", JSON.stringify(response, null, 2));
      throw new Error("API did not return audio data.");
    }
    
    return base64Audio;
  } catch (error) {
    console.error("Error generating speech with Gemini API:", error);
    throw error;
  }
};
