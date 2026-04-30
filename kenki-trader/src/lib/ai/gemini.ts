import { GoogleGenerativeAI } from "@google/generative-ai";

export const GEMINI_FLASH = "gemini-3.1-flash-lite-preview";
export const GEMINI_PRO   = "gemini-3.1-pro-preview";

// Runtime model names from settings override these defaults
export function getGeminiClient(apiKey: string) {
  return new GoogleGenerativeAI(apiKey);
}

export function getModel(apiKey: string, modelId: string) {
  const genAI = getGeminiClient(apiKey);
  return genAI.getGenerativeModel({ model: modelId });
}

export async function generateInsight(
  apiKey: string,
  modelId: string,
  prompt: string,
  systemContext?: string
): Promise<string> {
  try {
    const model = getModel(apiKey, modelId);
    const fullPrompt = systemContext
      ? `${systemContext}\n\n${prompt}`
      : prompt;
    const result = await model.generateContent(fullPrompt);
    return result.response.text();
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Gemini error: ${msg}`);
  }
}
