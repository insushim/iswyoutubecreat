import { GoogleGenerativeAI, GenerativeModel, GenerationConfig } from '@google/generative-ai';

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || '');

// Default generation config
const defaultConfig: GenerationConfig = {
  temperature: 0.7,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 8192,
};

// Model instances
let flashModel: GenerativeModel | null = null;
let proModel: GenerativeModel | null = null;

export function getGeminiFlash(): GenerativeModel {
  if (!flashModel) {
    flashModel = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-exp',
      generationConfig: defaultConfig,
    });
  }
  return flashModel;
}

export function getGeminiPro(): GenerativeModel {
  if (!proModel) {
    proModel = genAI.getGenerativeModel({
      model: 'gemini-1.5-pro',
      generationConfig: defaultConfig,
    });
  }
  return proModel;
}

export interface GeminiResponse {
  text: string;
  tokenCount?: number;
}

export async function generateContent(
  prompt: string,
  options?: {
    model?: 'flash' | 'pro';
    temperature?: number;
    maxTokens?: number;
  }
): Promise<GeminiResponse> {
  const model = options?.model === 'pro' ? getGeminiPro() : getGeminiFlash();

  try {
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        ...defaultConfig,
        temperature: options?.temperature ?? defaultConfig.temperature,
        maxOutputTokens: options?.maxTokens ?? defaultConfig.maxOutputTokens,
      },
    });

    const response = result.response;
    const text = response.text();

    return {
      text,
      tokenCount: response.usageMetadata?.totalTokenCount,
    };
  } catch (error) {
    console.error('Gemini API error:', error);
    throw error;
  }
}

export async function generateJSON<T>(
  prompt: string,
  options?: {
    model?: 'flash' | 'pro';
    temperature?: number;
  }
): Promise<T> {
  const jsonPrompt = `${prompt}

응답은 반드시 유효한 JSON 형식으로만 해주세요. 다른 텍스트 없이 JSON만 출력하세요.`;

  const response = await generateContent(jsonPrompt, options);

  try {
    // Clean up potential markdown code blocks
    let jsonText = response.text.trim();
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.slice(7);
    }
    if (jsonText.startsWith('```')) {
      jsonText = jsonText.slice(3);
    }
    if (jsonText.endsWith('```')) {
      jsonText = jsonText.slice(0, -3);
    }

    return JSON.parse(jsonText.trim()) as T;
  } catch {
    console.error('Failed to parse JSON response:', response.text);
    throw new Error('Invalid JSON response from Gemini');
  }
}

export async function streamContent(
  prompt: string,
  onChunk: (text: string) => void,
  options?: {
    model?: 'flash' | 'pro';
    temperature?: number;
  }
): Promise<void> {
  const model = options?.model === 'pro' ? getGeminiPro() : getGeminiFlash();

  const result = await model.generateContentStream({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      ...defaultConfig,
      temperature: options?.temperature ?? defaultConfig.temperature,
    },
  });

  for await (const chunk of result.stream) {
    const text = chunk.text();
    if (text) {
      onChunk(text);
    }
  }
}
