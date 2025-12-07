// BGM selection and sentiment analysis for automatic music matching

export interface BGMTrack {
  id: string;
  name: string;
  artist: string;
  duration: number; // seconds
  mood: string[];
  genre: string;
  bpm: number;
  source: 'youtube-audio-library' | 'pixabay' | 'custom';
  url: string;
  attribution?: string;
  license: 'free' | 'creative-commons' | 'royalty-free';
}

export const MOOD_CATEGORIES = {
  motivational: ['uplifting', 'energetic', 'inspiring', 'powerful', 'triumphant'],
  calm: ['peaceful', 'ambient', 'relaxing', 'serene', 'gentle'],
  serious: ['dramatic', 'cinematic', 'intense', 'epic', 'suspenseful'],
  happy: ['cheerful', 'bright', 'positive', 'joyful', 'playful'],
  thoughtful: ['contemplative', 'reflective', 'gentle', 'introspective', 'mellow'],
  corporate: ['professional', 'modern', 'clean', 'business', 'tech'],
} as const;

export type MoodCategory = keyof typeof MOOD_CATEGORIES;

// Map content types to recommended moods
export const CONTENT_TYPE_MOODS: Record<string, MoodCategory[]> = {
  educational: ['thoughtful', 'corporate', 'calm'],
  motivational: ['motivational', 'serious', 'happy'],
  listicle: ['happy', 'corporate', 'motivational'],
  storytelling: ['thoughtful', 'serious', 'calm'],
  quickTip: ['happy', 'motivational', 'corporate'],
  comparison: ['corporate', 'thoughtful', 'calm'],
  howTo: ['corporate', 'calm', 'thoughtful'],
  qna: ['calm', 'thoughtful', 'corporate'],
};

// Sentiment analysis result
export interface SentimentResult {
  overall: 'positive' | 'negative' | 'neutral';
  energy: 'high' | 'medium' | 'low';
  recommendedMoods: MoodCategory[];
  confidenceScore: number;
}

// Simple keyword-based sentiment analysis
export function analyzeScriptSentiment(script: string): SentimentResult {
  const lowerScript = script.toLowerCase();

  // Positive indicators
  const positiveKeywords = [
    '성공', '행복', '기쁨', '좋은', '훌륭한', '최고', '긍정', '성장', '발전',
    '희망', '감사', '축하', '멋진', '아름다운', '사랑', '열정', '도전', '기회',
  ];

  // Negative indicators
  const negativeKeywords = [
    '실패', '어려움', '문제', '힘든', '고통', '슬픔', '불안', '걱정', '두려움',
    '스트레스', '피곤', '지친', '포기', '좌절',
  ];

  // Energy indicators
  const highEnergyKeywords = [
    '지금', '바로', '즉시', '빨리', '강력', '폭발', '급', '당장', '놀라운',
    '충격', '엄청난', '대단한',
  ];

  const lowEnergyKeywords = [
    '천천히', '조용히', '평화', '편안', '여유', '차분', '고요', '명상',
  ];

  // Count occurrences
  const positiveCount = positiveKeywords.filter(kw => lowerScript.includes(kw)).length;
  const negativeCount = negativeKeywords.filter(kw => lowerScript.includes(kw)).length;
  const highEnergyCount = highEnergyKeywords.filter(kw => lowerScript.includes(kw)).length;
  const lowEnergyCount = lowEnergyKeywords.filter(kw => lowerScript.includes(kw)).length;

  // Determine overall sentiment
  const overall =
    positiveCount > negativeCount + 2
      ? 'positive'
      : negativeCount > positiveCount + 2
        ? 'negative'
        : 'neutral';

  // Determine energy level
  const energy =
    highEnergyCount > lowEnergyCount + 2
      ? 'high'
      : lowEnergyCount > highEnergyCount + 2
        ? 'low'
        : 'medium';

  // Recommend moods based on analysis
  const recommendedMoods: MoodCategory[] = [];

  if (overall === 'positive') {
    if (energy === 'high') {
      recommendedMoods.push('motivational', 'happy');
    } else {
      recommendedMoods.push('calm', 'thoughtful');
    }
  } else if (overall === 'negative') {
    if (energy === 'high') {
      recommendedMoods.push('serious', 'motivational');
    } else {
      recommendedMoods.push('thoughtful', 'calm');
    }
  } else {
    recommendedMoods.push('corporate', 'thoughtful');
  }

  // Calculate confidence
  const totalKeywords = positiveCount + negativeCount + highEnergyCount + lowEnergyCount;
  const confidenceScore = Math.min(totalKeywords / 10, 1);

  return {
    overall,
    energy,
    recommendedMoods,
    confidenceScore,
  };
}

// Select BGM based on sentiment and content type
export function selectBGM(
  sentiment: SentimentResult,
  contentType: string,
  duration: number,
  availableTracks: BGMTrack[]
): BGMTrack | null {
  const contentMoods = CONTENT_TYPE_MOODS[contentType] || ['corporate'];
  const allRecommendedMoods = [...new Set([...sentiment.recommendedMoods, ...contentMoods])];

  // Filter tracks by mood and duration
  const matchingTracks = availableTracks.filter(track => {
    const moodMatch = track.mood.some(mood =>
      allRecommendedMoods.some(recommended =>
        (MOOD_CATEGORIES[recommended as MoodCategory] as readonly string[] | undefined)?.includes(mood)
      )
    );
    const durationMatch = track.duration >= duration || track.duration >= 60; // Can loop
    return moodMatch && durationMatch;
  });

  if (matchingTracks.length === 0) {
    // Fallback to any track with matching duration
    const fallbackTracks = availableTracks.filter(t => t.duration >= duration || t.duration >= 60);
    return fallbackTracks[0] || null;
  }

  // Score and sort tracks
  const scoredTracks = matchingTracks.map(track => {
    let score = 0;

    // Mood match score
    track.mood.forEach(mood => {
      sentiment.recommendedMoods.forEach(recommended => {
        if ((MOOD_CATEGORIES[recommended] as readonly string[] | undefined)?.includes(mood)) {
          score += 2;
        }
      });
    });

    // Duration preference (prefer tracks close to needed duration)
    const durationDiff = Math.abs(track.duration - duration);
    score -= durationDiff / 60; // Penalty for each minute difference

    return { track, score };
  });

  scoredTracks.sort((a, b) => b.score - a.score);
  return scoredTracks[0]?.track || null;
}

// Default BGM volume levels for different scenarios
export const BGM_VOLUME_PRESETS = {
  background: 0.15, // During narration
  transition: 0.25, // During visual transitions
  intro: 0.20, // Intro sequence
  outro: 0.20, // Outro sequence
  silent: 0.08, // Almost silent, for emphasis
};
