export interface TemplateSection {
  id: string;
  name: string;
  duration: number; // seconds
  prompt: string;
}

export interface VideoTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  structure: TemplateSection[];
  visualStyle: string;
  pace: 'slow' | 'moderate' | 'dynamic' | 'fast';
  targetDuration: string;
  category: string;
}

export const VIDEO_TEMPLATES: Record<string, VideoTemplate> = {
  educational: {
    id: 'educational',
    name: '교육형',
    description: '정보를 체계적으로 전달하는 교육 콘텐츠',
    icon: '📚',
    structure: [
      { id: 'hook', name: '후킹', duration: 15, prompt: '시청자의 관심을 끄는 강력한 첫 문장' },
      { id: 'intro', name: '소개', duration: 30, prompt: '주제 소개 및 영상에서 다룰 내용 안내' },
      { id: 'point1', name: '핵심 포인트 1', duration: 60, prompt: '첫 번째 핵심 정보 설명' },
      { id: 'point2', name: '핵심 포인트 2', duration: 60, prompt: '두 번째 핵심 정보 설명' },
      { id: 'point3', name: '핵심 포인트 3', duration: 60, prompt: '세 번째 핵심 정보 설명' },
      { id: 'summary', name: '요약', duration: 30, prompt: '핵심 내용 요약 정리' },
      { id: 'cta', name: 'CTA', duration: 15, prompt: '구독, 좋아요, 댓글 유도' },
    ],
    visualStyle: 'clean-professional',
    pace: 'moderate',
    targetDuration: '5-8min',
    category: 'education',
  },

  motivational: {
    id: 'motivational',
    name: '동기부여형',
    description: '감정적 호소와 영감을 주는 콘텐츠',
    icon: '🔥',
    structure: [
      { id: 'powerful-hook', name: '강력한 후킹', duration: 10, prompt: '감정을 자극하는 강력한 시작' },
      { id: 'story', name: '스토리', duration: 90, prompt: '공감할 수 있는 이야기나 사례' },
      { id: 'lesson', name: '교훈', duration: 60, prompt: '이야기에서 얻을 수 있는 교훈' },
      { id: 'action', name: '실천 방법', duration: 45, prompt: '바로 적용할 수 있는 구체적 방법' },
      { id: 'inspiration', name: '영감', duration: 30, prompt: '마무리 영감 메시지' },
    ],
    visualStyle: 'cinematic-epic',
    pace: 'dynamic',
    targetDuration: '3-5min',
    category: 'motivation',
  },

  listicle: {
    id: 'listicle',
    name: '리스트형',
    description: '숫자 기반의 정보 나열 콘텐츠',
    icon: '📋',
    structure: [
      { id: 'intro', name: '소개', duration: 20, prompt: '리스트 주제 소개' },
      { id: 'item1', name: '항목 1', duration: 45, prompt: '첫 번째 항목 설명' },
      { id: 'item2', name: '항목 2', duration: 45, prompt: '두 번째 항목 설명' },
      { id: 'item3', name: '항목 3', duration: 45, prompt: '세 번째 항목 설명' },
      { id: 'item4', name: '항목 4', duration: 45, prompt: '네 번째 항목 설명' },
      { id: 'item5', name: '항목 5', duration: 45, prompt: '다섯 번째 항목 설명' },
      { id: 'bonus', name: '보너스', duration: 30, prompt: '추가 보너스 팁' },
      { id: 'outro', name: '마무리', duration: 15, prompt: '마무리 및 CTA' },
    ],
    visualStyle: 'numbered-cards',
    pace: 'fast',
    targetDuration: '5-7min',
    category: 'list',
  },

  storytelling: {
    id: 'storytelling',
    name: '스토리형',
    description: '이야기 구조를 활용한 콘텐츠',
    icon: '📖',
    structure: [
      { id: 'scene-setting', name: '배경 설정', duration: 30, prompt: '이야기의 배경과 상황 설정' },
      { id: 'conflict', name: '갈등/문제', duration: 60, prompt: '핵심 갈등이나 문제 상황' },
      { id: 'journey', name: '여정', duration: 120, prompt: '문제 해결을 위한 과정' },
      { id: 'resolution', name: '해결', duration: 60, prompt: '문제 해결과 결과' },
      { id: 'moral', name: '교훈', duration: 30, prompt: '이야기에서 얻는 교훈' },
    ],
    visualStyle: 'narrative-dramatic',
    pace: 'moderate',
    targetDuration: '6-10min',
    category: 'story',
  },

  quickTip: {
    id: 'quickTip',
    name: '퀵팁형 (Shorts)',
    description: '짧고 임팩트 있는 팁 콘텐츠',
    icon: '⚡',
    structure: [
      { id: 'hook', name: '후킹', duration: 3, prompt: '즉각적인 관심 유발' },
      { id: 'tip', name: '핵심 팁', duration: 25, prompt: '하나의 핵심 팁 전달' },
      { id: 'example', name: '예시', duration: 20, prompt: '간단한 예시나 적용 방법' },
      { id: 'cta', name: 'CTA', duration: 5, prompt: '팔로우/구독 유도' },
    ],
    visualStyle: 'bold-vertical',
    pace: 'fast',
    targetDuration: '30-60sec',
    category: 'shorts',
  },

  comparison: {
    id: 'comparison',
    name: '비교형',
    description: '두 가지 옵션을 비교 분석하는 콘텐츠',
    icon: '⚖️',
    structure: [
      { id: 'intro', name: '소개', duration: 20, prompt: '비교 주제 소개' },
      { id: 'option-a', name: '옵션 A', duration: 60, prompt: '첫 번째 옵션의 장단점' },
      { id: 'option-b', name: '옵션 B', duration: 60, prompt: '두 번째 옵션의 장단점' },
      { id: 'analysis', name: '분석', duration: 45, prompt: '객관적 비교 분석' },
      { id: 'verdict', name: '결론', duration: 30, prompt: '상황별 추천 및 결론' },
    ],
    visualStyle: 'split-screen',
    pace: 'moderate',
    targetDuration: '4-6min',
    category: 'comparison',
  },

  howTo: {
    id: 'howTo',
    name: 'How-to형',
    description: '단계별 실행 가이드 콘텐츠',
    icon: '🛠️',
    structure: [
      { id: 'result-preview', name: '결과 미리보기', duration: 15, prompt: '완성 결과 미리 보여주기' },
      { id: 'intro', name: '소개', duration: 20, prompt: '무엇을 배울지 안내' },
      { id: 'step1', name: '단계 1', duration: 60, prompt: '첫 번째 단계 상세 설명' },
      { id: 'step2', name: '단계 2', duration: 60, prompt: '두 번째 단계 상세 설명' },
      { id: 'step3', name: '단계 3', duration: 60, prompt: '세 번째 단계 상세 설명' },
      { id: 'recap', name: '요약', duration: 30, prompt: '전체 과정 요약' },
      { id: 'cta', name: 'CTA', duration: 15, prompt: '실천 유도 및 구독 안내' },
    ],
    visualStyle: 'step-by-step',
    pace: 'moderate',
    targetDuration: '5-8min',
    category: 'tutorial',
  },

  qna: {
    id: 'qna',
    name: 'Q&A형',
    description: '질문과 답변 형식의 콘텐츠',
    icon: '❓',
    structure: [
      { id: 'question', name: '질문 제시', duration: 15, prompt: '핵심 질문 제시' },
      { id: 'context', name: '배경 설명', duration: 30, prompt: '질문의 배경과 맥락' },
      { id: 'answer', name: '답변', duration: 90, prompt: '상세한 답변 제공' },
      { id: 'examples', name: '사례', duration: 45, prompt: '구체적인 예시나 사례' },
      { id: 'followup', name: '추가 정보', duration: 20, prompt: '관련 추가 정보 안내' },
    ],
    visualStyle: 'conversational',
    pace: 'moderate',
    targetDuration: '3-5min',
    category: 'qna',
  },
};

export const ALL_TEMPLATES = Object.values(VIDEO_TEMPLATES);

// Alias for compatibility
export const TEMPLATES = ALL_TEMPLATES;

export function getTemplateById(templateId: string): VideoTemplate | undefined {
  return VIDEO_TEMPLATES[templateId];
}

export function getTemplatesByCategory(category: string): VideoTemplate[] {
  return ALL_TEMPLATES.filter(t => t.category === category);
}

export function calculateTotalDuration(template: VideoTemplate): number {
  return template.structure.reduce((acc, section) => acc + section.duration, 0);
}
