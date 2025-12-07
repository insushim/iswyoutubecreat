import { generateJSON } from './client';
import { buildTopicAnalysisPrompt } from './prompts';

export interface TopicAnalysis {
  isValid: boolean;
  safetyScore: number;
  monetizationSafe: boolean;
  enhancedTitle: string;
  suggestedAngles: {
    angle: string;
    description: string;
  }[];
  relatedTopics: string[];
  targetAudience: {
    ageRange: string;
    interests: string[];
    painPoints: string[];
  };
  competitionLevel: 'low' | 'medium' | 'high';
  estimatedViews: string;
  recommendations: string[];
}

export async function analyzeTopic(topic: string): Promise<TopicAnalysis> {
  const prompt = buildTopicAnalysisPrompt(topic);
  const result = await generateJSON<TopicAnalysis>(prompt, {
    temperature: 0.6,
  });

  // Ensure all required fields have default values
  return {
    isValid: result.isValid ?? true,
    safetyScore: result.safetyScore ?? 80,
    monetizationSafe: result.monetizationSafe ?? true,
    enhancedTitle: result.enhancedTitle || topic,
    suggestedAngles: result.suggestedAngles || [],
    relatedTopics: result.relatedTopics || [],
    targetAudience: result.targetAudience || {
      ageRange: '20-40',
      interests: [],
      painPoints: [],
    },
    competitionLevel: result.competitionLevel || 'medium',
    estimatedViews: result.estimatedViews || '1,000-10,000',
    recommendations: result.recommendations || [],
  };
}

export async function validateCustomTopic(topic: string): Promise<{
  valid: boolean;
  reason?: string;
  suggestions?: string[];
}> {
  const prompt = `다음 YouTube 콘텐츠 주제의 적합성을 평가해주세요.

주제: "${topic}"

평가 기준:
1. YouTube 커뮤니티 가이드라인 준수
2. 수익화 정책 적합성
3. 시청자에게 가치 제공 가능성
4. 콘텐츠 제작 실현 가능성

JSON 형식으로 응답해주세요:
{
  "valid": true/false,
  "reason": "판단 이유",
  "issues": ["문제점들 (있는 경우)"],
  "suggestions": ["개선 제안들"]
}`;

  const result = await generateJSON<{
    valid: boolean;
    reason: string;
    issues: string[];
    suggestions: string[];
  }>(prompt, { temperature: 0.3 });

  return {
    valid: result.valid,
    reason: result.reason,
    suggestions: result.suggestions,
  };
}

export async function generateRelatedTopics(
  baseTopic: string,
  count: number = 5
): Promise<string[]> {
  const prompt = `"${baseTopic}"와 관련된 YouTube 콘텐츠 주제 ${count}개를 제안해주세요.

조건:
- 원본 주제와 관련이 있지만 다른 각도
- 시청자 관심을 끌 수 있는 주제
- 구체적이고 실행 가능한 주제

JSON 형식으로 응답해주세요:
{
  "topics": ["주제1", "주제2", ...]
}`;

  const result = await generateJSON<{ topics: string[] }>(prompt);
  return result.topics.slice(0, count);
}

export async function suggestTopicCombinations(
  topics: string[]
): Promise<{
  combinations: string[];
  best: string;
}> {
  const prompt = `다음 주제들을 창의적으로 조합한 새로운 YouTube 콘텐츠 주제를 제안해주세요.

주제들: ${topics.join(', ')}

JSON 형식으로 응답해주세요:
{
  "combinations": ["조합 주제 1", "조합 주제 2", "조합 주제 3"],
  "best": "가장 추천하는 조합",
  "reason": "추천 이유"
}`;

  const result = await generateJSON<{
    combinations: string[];
    best: string;
    reason: string;
  }>(prompt);

  return {
    combinations: result.combinations,
    best: result.best,
  };
}

export async function getTrendingAngles(
  topic: string
): Promise<{
  angles: string[];
  trending: string[];
}> {
  const prompt = `"${topic}" 주제에 대해 현재 트렌드에 맞는 접근 방식을 제안해주세요.

JSON 형식으로 응답해주세요:
{
  "angles": ["접근 방식 1", "접근 방식 2", "접근 방식 3"],
  "trending": ["현재 인기 있는 관련 키워드들"],
  "avoidAngles": ["피해야 할 접근 방식들"]
}`;

  const result = await generateJSON<{
    angles: string[];
    trending: string[];
    avoidAngles: string[];
  }>(prompt);

  return {
    angles: result.angles,
    trending: result.trending,
  };
}
