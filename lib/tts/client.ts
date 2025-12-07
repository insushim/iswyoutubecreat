import { VoiceConfig, getVoiceById, getVoiceCost } from '@/lib/constants/voices';

const GOOGLE_TTS_API_URL = 'https://texttospeech.googleapis.com/v1/text:synthesize';

export interface TTSRequest {
  text: string;
  voiceId: string;
  speakingRate?: number; // 0.25 to 4.0, default 1.0
  pitch?: number; // -20.0 to 20.0, default 0
  volumeGainDb?: number; // -96.0 to 16.0, default 0
  useSSML?: boolean;
}

export interface TTSResponse {
  audioContent: string; // base64 encoded audio
  characterCount: number;
  estimatedCost: number;
}

export async function synthesizeSpeech(request: TTSRequest): Promise<TTSResponse> {
  const voice = getVoiceById(request.voiceId);
  if (!voice) {
    throw new Error(`Voice not found: ${request.voiceId}`);
  }

  const apiKey = process.env.GOOGLE_CLOUD_TTS_KEY;
  if (!apiKey) {
    throw new Error('Google Cloud TTS API key not configured');
  }

  const textInput = request.useSSML
    ? { ssml: request.text }
    : { text: request.text };

  const requestBody = {
    input: textInput,
    voice: {
      languageCode: voice.languageCode,
      name: voice.id,
    },
    audioConfig: {
      audioEncoding: 'MP3',
      sampleRateHertz: voice.sampleRate,
      speakingRate: request.speakingRate ?? 1.0,
      pitch: request.pitch ?? 0,
      volumeGainDb: request.volumeGainDb ?? 0,
    },
  };

  const response = await fetch(`${GOOGLE_TTS_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`TTS API error: ${error}`);
  }

  const data = await response.json();
  const characterCount = request.text.length;
  const estimatedCost = getVoiceCost(request.voiceId, characterCount);

  return {
    audioContent: data.audioContent,
    characterCount,
    estimatedCost,
  };
}

export async function synthesizeLongText(
  text: string,
  voiceId: string,
  options?: Partial<Omit<TTSRequest, 'text' | 'voiceId'>>
): Promise<TTSResponse[]> {
  // Google TTS has a 5000 character limit per request
  const MAX_CHARS = 4500; // Leave some buffer
  const chunks: string[] = [];

  // Split by sentences to avoid cutting words
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  let currentChunk = '';

  for (const sentence of sentences) {
    if ((currentChunk + sentence).length > MAX_CHARS) {
      if (currentChunk) {
        chunks.push(currentChunk.trim());
      }
      currentChunk = sentence;
    } else {
      currentChunk += sentence;
    }
  }

  if (currentChunk) {
    chunks.push(currentChunk.trim());
  }

  // Synthesize each chunk
  const results: TTSResponse[] = [];
  for (const chunk of chunks) {
    const result = await synthesizeSpeech({
      text: chunk,
      voiceId,
      ...options,
    });
    results.push(result);
  }

  return results;
}

export function base64ToBuffer(base64: string): Buffer {
  return Buffer.from(base64, 'base64');
}

export async function estimateTTSCost(
  text: string,
  voiceId: string
): Promise<{ characterCount: number; estimatedCost: number }> {
  const characterCount = text.length;
  const estimatedCost = getVoiceCost(voiceId, characterCount);
  return { characterCount, estimatedCost };
}
