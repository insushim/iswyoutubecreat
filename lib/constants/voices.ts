export interface VoiceConfig {
  id: string;
  name: string;
  gender: 'male' | 'female';
  style: string;
  description: string;
  languageCode: string;
  sampleRate: number;
  previewUrl?: string;
}

export const VOICE_CONFIGS: Record<string, VoiceConfig> = {
  // Google Cloud TTS - Korean Neural2 voices
  'ko-KR-Neural2-A': {
    id: 'ko-KR-Neural2-A',
    name: '지현 (여성)',
    gender: 'female',
    style: 'professional',
    description: '차분하고 전문적인 여성 음성',
    languageCode: 'ko-KR',
    sampleRate: 24000,
  },
  'ko-KR-Neural2-B': {
    id: 'ko-KR-Neural2-B',
    name: '민준 (남성)',
    gender: 'male',
    style: 'professional',
    description: '신뢰감 있는 남성 음성',
    languageCode: 'ko-KR',
    sampleRate: 24000,
  },
  'ko-KR-Neural2-C': {
    id: 'ko-KR-Neural2-C',
    name: '서연 (여성)',
    gender: 'female',
    style: 'warm',
    description: '따뜻하고 친근한 여성 음성',
    languageCode: 'ko-KR',
    sampleRate: 24000,
  },

  // Google Cloud TTS - Korean Wavenet voices
  'ko-KR-Wavenet-A': {
    id: 'ko-KR-Wavenet-A',
    name: '수빈 (여성)',
    gender: 'female',
    style: 'natural',
    description: '자연스러운 여성 음성',
    languageCode: 'ko-KR',
    sampleRate: 24000,
  },
  'ko-KR-Wavenet-B': {
    id: 'ko-KR-Wavenet-B',
    name: '준서 (남성)',
    gender: 'male',
    style: 'natural',
    description: '자연스러운 남성 음성',
    languageCode: 'ko-KR',
    sampleRate: 24000,
  },
  'ko-KR-Wavenet-C': {
    id: 'ko-KR-Wavenet-C',
    name: '하은 (여성)',
    gender: 'female',
    style: 'bright',
    description: '밝고 활기찬 여성 음성',
    languageCode: 'ko-KR',
    sampleRate: 24000,
  },
  'ko-KR-Wavenet-D': {
    id: 'ko-KR-Wavenet-D',
    name: '도윤 (남성)',
    gender: 'male',
    style: 'calm',
    description: '차분하고 편안한 남성 음성',
    languageCode: 'ko-KR',
    sampleRate: 24000,
  },

  // Google Cloud TTS - Korean Standard voices (lower cost)
  'ko-KR-Standard-A': {
    id: 'ko-KR-Standard-A',
    name: '기본 여성',
    gender: 'female',
    style: 'standard',
    description: '기본 여성 음성 (경제적)',
    languageCode: 'ko-KR',
    sampleRate: 24000,
  },
  'ko-KR-Standard-B': {
    id: 'ko-KR-Standard-B',
    name: '기본 남성',
    gender: 'male',
    style: 'standard',
    description: '기본 남성 음성 (경제적)',
    languageCode: 'ko-KR',
    sampleRate: 24000,
  },
};

export const ALL_VOICES = Object.values(VOICE_CONFIGS);

export const VOICE_BY_STYLE = {
  professional: ALL_VOICES.filter(v => v.style === 'professional'),
  warm: ALL_VOICES.filter(v => v.style === 'warm'),
  natural: ALL_VOICES.filter(v => v.style === 'natural'),
  bright: ALL_VOICES.filter(v => v.style === 'bright'),
  calm: ALL_VOICES.filter(v => v.style === 'calm'),
  standard: ALL_VOICES.filter(v => v.style === 'standard'),
};

export const VOICE_BY_GENDER = {
  male: ALL_VOICES.filter(v => v.gender === 'male'),
  female: ALL_VOICES.filter(v => v.gender === 'female'),
};

export function getVoiceById(voiceId: string): VoiceConfig | undefined {
  return VOICE_CONFIGS[voiceId];
}

export function getVoicesByGender(gender: 'male' | 'female'): VoiceConfig[] {
  return VOICE_BY_GENDER[gender];
}

export function getVoicesByStyle(style: string): VoiceConfig[] {
  return ALL_VOICES.filter(v => v.style === style);
}

// Voice pricing (per 1 million characters)
export const VOICE_PRICING = {
  neural2: 16.00, // $16 per 1M characters
  wavenet: 16.00, // $16 per 1M characters
  standard: 4.00, // $4 per 1M characters
};

export function getVoiceCost(voiceId: string, characterCount: number): number {
  const isNeural = voiceId.includes('Neural');
  const isWavenet = voiceId.includes('Wavenet');

  const pricePerMillion = isNeural || isWavenet
    ? VOICE_PRICING.wavenet
    : VOICE_PRICING.standard;

  return (characterCount / 1_000_000) * pricePerMillion;
}
