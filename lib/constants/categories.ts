export interface Subcategory {
  id: string;
  name: string;
  keywords: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  subcategories: Subcategory[];
}

export const TOPIC_CATEGORIES: Record<string, Category> = {
  // 자기계발 & 성장 (10개)
  selfDevelopment: {
    id: 'selfDevelopment',
    name: '자기계발',
    icon: '🌱',
    subcategories: [
      { id: 'habits', name: '습관 형성', keywords: ['습관', '루틴', '매일'] },
      { id: 'goals', name: '목표 설정', keywords: ['목표', '계획', '달성'] },
      { id: 'motivation', name: '동기부여', keywords: ['동기', '의지', '열정'] },
      { id: 'mindset', name: '마인드셋', keywords: ['마인드', '생각', '태도'] },
      { id: 'self-reflection', name: '자기성찰', keywords: ['성찰', '내면', '반성'] },
      { id: 'confidence', name: '자신감 향상', keywords: ['자신감', '용기', '도전'] },
      { id: 'resilience', name: '회복탄력성', keywords: ['회복', '극복', '강인함'] },
      { id: 'discipline', name: '자기 절제', keywords: ['절제', '통제', '의지력'] },
      { id: 'personal-branding', name: '퍼스널 브랜딩', keywords: ['브랜딩', '이미지', '평판'] },
      { id: 'life-design', name: '인생 설계', keywords: ['인생', '설계', '미래'] },
    ]
  },

  // 비즈니스 & 커리어 (8개)
  business: {
    id: 'business',
    name: '비즈니스',
    icon: '💼',
    subcategories: [
      { id: 'entrepreneurship', name: '창업/스타트업', keywords: ['창업', '스타트업', '사업'] },
      { id: 'leadership', name: '리더십', keywords: ['리더', '관리', '팀'] },
      { id: 'career-growth', name: '커리어 성장', keywords: ['커리어', '승진', '이직'] },
      { id: 'networking', name: '네트워킹', keywords: ['인맥', '관계', '네트워크'] },
      { id: 'negotiation', name: '협상 스킬', keywords: ['협상', '설득', '계약'] },
      { id: 'presentation', name: '프레젠테이션', keywords: ['발표', 'PT', '스피치'] },
      { id: 'side-hustle', name: '부업/N잡', keywords: ['부업', 'N잡', '투잡'] },
      { id: 'freelancing', name: '프리랜서', keywords: ['프리랜서', '독립', '자유직'] },
    ]
  },

  // 학습 & 교육 (7개)
  education: {
    id: 'education',
    name: '학습/교육',
    icon: '📖',
    subcategories: [
      { id: 'study-methods', name: '학습법', keywords: ['공부법', '학습', '암기'] },
      { id: 'speed-reading', name: '속독/독서법', keywords: ['독서', '속독', '책'] },
      { id: 'memory', name: '기억력 향상', keywords: ['기억력', '암기', '뇌'] },
      { id: 'focus', name: '집중력 강화', keywords: ['집중', '몰입', '플로우'] },
      { id: 'language-learning', name: '외국어 학습', keywords: ['영어', '외국어', '언어'] },
      { id: 'online-learning', name: '온라인 학습', keywords: ['온라인', '인강', '독학'] },
      { id: 'certification', name: '자격증/시험', keywords: ['자격증', '시험', '합격'] },
    ]
  },

  // 재테크 & 경제 (6개)
  finance: {
    id: 'finance',
    name: '재테크',
    icon: '💰',
    subcategories: [
      { id: 'saving', name: '저축/절약', keywords: ['저축', '절약', '돈관리'] },
      { id: 'investing-basics', name: '투자 기초', keywords: ['투자', '재테크', '자산'] },
      { id: 'financial-freedom', name: '경제적 자유', keywords: ['파이어', '은퇴', '자유'] },
      { id: 'budgeting', name: '예산 관리', keywords: ['예산', '가계부', '지출'] },
      { id: 'passive-income', name: '패시브 인컴', keywords: ['수동수입', '자동화', '수익'] },
      { id: 'financial-literacy', name: '금융 지식', keywords: ['금융', '경제', '상식'] },
    ]
  },

  // 건강 & 웰빙 (7개)
  health: {
    id: 'health',
    name: '건강/웰빙',
    icon: '🏃',
    subcategories: [
      { id: 'fitness', name: '운동/피트니스', keywords: ['운동', '헬스', '피트니스'] },
      { id: 'nutrition', name: '영양/식단', keywords: ['영양', '식단', '건강식'] },
      { id: 'sleep', name: '수면 최적화', keywords: ['수면', '잠', '숙면'] },
      { id: 'mental-health', name: '정신 건강', keywords: ['정신건강', '마음', '심리'] },
      { id: 'stress-management', name: '스트레스 관리', keywords: ['스트레스', '해소', '휴식'] },
      { id: 'meditation', name: '명상/마음챙김', keywords: ['명상', '마음챙김', '평화'] },
      { id: 'longevity', name: '장수/안티에이징', keywords: ['장수', '건강', '젊음'] },
    ]
  },

  // 심리 & 마인드 (5개)
  psychology: {
    id: 'psychology',
    name: '심리/마인드',
    icon: '🧠',
    subcategories: [
      { id: 'emotional-intelligence', name: '감정 지능', keywords: ['감정', 'EQ', '공감'] },
      { id: 'cognitive-bias', name: '인지 편향', keywords: ['편향', '오류', '심리'] },
      { id: 'positive-thinking', name: '긍정 심리학', keywords: ['긍정', '행복', '웰빙'] },
      { id: 'decision-making', name: '의사결정', keywords: ['결정', '선택', '판단'] },
      { id: 'behavioral-change', name: '행동 변화', keywords: ['행동', '변화', '개선'] },
    ]
  },

  // 인간관계 (5개)
  relationships: {
    id: 'relationships',
    name: '인간관계',
    icon: '👥',
    subcategories: [
      { id: 'communication', name: '커뮤니케이션', keywords: ['소통', '대화', '커뮤니케이션'] },
      { id: 'social-skills', name: '사회성 향상', keywords: ['사회성', '대인관계', '친화력'] },
      { id: 'conflict-resolution', name: '갈등 해결', keywords: ['갈등', '화해', '조정'] },
      { id: 'influence', name: '영향력/설득', keywords: ['영향력', '설득', '카리스마'] },
      { id: 'boundaries', name: '건강한 경계', keywords: ['경계', '거절', '자존감'] },
    ]
  },

  // 생산성 & 시간관리 (5개)
  productivity: {
    id: 'productivity',
    name: '생산성',
    icon: '⏰',
    subcategories: [
      { id: 'time-management', name: '시간 관리', keywords: ['시간', '관리', '효율'] },
      { id: 'productivity-systems', name: '생산성 시스템', keywords: ['생산성', 'GTD', '시스템'] },
      { id: 'procrastination', name: '미루기 극복', keywords: ['미루기', '실행력', '행동'] },
      { id: 'deep-work', name: '딥워크', keywords: ['딥워크', '몰입', '집중'] },
      { id: 'work-life-balance', name: '워라밸', keywords: ['워라밸', '균형', '삶'] },
    ]
  },

  // 창의성 & 혁신 (4개)
  creativity: {
    id: 'creativity',
    name: '창의성',
    icon: '💡',
    subcategories: [
      { id: 'creative-thinking', name: '창의적 사고', keywords: ['창의', '아이디어', '발상'] },
      { id: 'problem-solving', name: '문제 해결', keywords: ['문제해결', '분석', '해결'] },
      { id: 'innovation', name: '혁신', keywords: ['혁신', '변화', '새로운'] },
      { id: 'design-thinking', name: '디자인 씽킹', keywords: ['디자인씽킹', '공감', '프로토타입'] },
    ]
  },

  // 테크 & 디지털 (6개)
  technology: {
    id: 'technology',
    name: '테크/디지털',
    icon: '🖥️',
    subcategories: [
      { id: 'ai-productivity', name: 'AI 활용법', keywords: ['AI', '인공지능', 'ChatGPT'] },
      { id: 'digital-tools', name: '디지털 도구', keywords: ['앱', '도구', '생산성앱'] },
      { id: 'automation', name: '자동화', keywords: ['자동화', '노코드', '효율화'] },
      { id: 'digital-minimalism', name: '디지털 미니멀리즘', keywords: ['미니멀', '디톡스', '단순화'] },
      { id: 'coding-basics', name: '코딩 기초', keywords: ['코딩', '프로그래밍', '개발'] },
      { id: 'future-tech', name: '미래 기술', keywords: ['미래', '트렌드', '기술'] },
    ]
  },

  // 라이프스타일 (5개)
  lifestyle: {
    id: 'lifestyle',
    name: '라이프스타일',
    icon: '🎨',
    subcategories: [
      { id: 'minimalism', name: '미니멀 라이프', keywords: ['미니멀', '단순', '정리'] },
      { id: 'morning-routine', name: '모닝 루틴', keywords: ['아침', '루틴', '시작'] },
      { id: 'evening-routine', name: '이브닝 루틴', keywords: ['저녁', '루틴', '마무리'] },
      { id: 'journaling', name: '저널링/기록', keywords: ['저널', '일기', '기록'] },
      { id: 'gratitude', name: '감사 습관', keywords: ['감사', '긍정', '행복'] },
    ]
  },

  // 콘텐츠 & 미디어 (4개)
  content: {
    id: 'content',
    name: '콘텐츠/미디어',
    icon: '📱',
    subcategories: [
      { id: 'youtube-growth', name: 'YouTube 성장', keywords: ['유튜브', '채널', '구독자'] },
      { id: 'content-creation', name: '콘텐츠 제작', keywords: ['콘텐츠', '제작', '크리에이터'] },
      { id: 'writing', name: '글쓰기', keywords: ['글쓰기', '작문', '블로그'] },
      { id: 'public-speaking', name: '스피킹', keywords: ['스피치', '발표', '말하기'] },
    ]
  },

  // 글로벌 & 문화 (3개)
  global: {
    id: 'global',
    name: '글로벌/문화',
    icon: '🌍',
    subcategories: [
      { id: 'cross-cultural', name: '글로벌 마인드', keywords: ['글로벌', '문화', '국제'] },
      { id: 'travel-growth', name: '여행을 통한 성장', keywords: ['여행', '경험', '세계'] },
      { id: 'philosophy', name: '철학/지혜', keywords: ['철학', '지혜', '사상'] },
    ]
  },
} as const;

// 전체 카테고리 수: 75개 서브카테고리
export const ALL_SUBCATEGORIES = Object.values(TOPIC_CATEGORIES)
  .flatMap(cat => cat.subcategories);

// 빠른 검색용 플랫 맵
export const CATEGORY_MAP = new Map(
  ALL_SUBCATEGORIES.map(sub => [sub.id, sub])
);

// 카테고리별 색상
export const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  selfDevelopment: { bg: 'bg-green-100', text: 'text-green-700' },
  business: { bg: 'bg-blue-100', text: 'text-blue-700' },
  education: { bg: 'bg-purple-100', text: 'text-purple-700' },
  finance: { bg: 'bg-yellow-100', text: 'text-yellow-700' },
  health: { bg: 'bg-red-100', text: 'text-red-700' },
  psychology: { bg: 'bg-pink-100', text: 'text-pink-700' },
  relationships: { bg: 'bg-orange-100', text: 'text-orange-700' },
  productivity: { bg: 'bg-cyan-100', text: 'text-cyan-700' },
  creativity: { bg: 'bg-amber-100', text: 'text-amber-700' },
  technology: { bg: 'bg-indigo-100', text: 'text-indigo-700' },
  lifestyle: { bg: 'bg-teal-100', text: 'text-teal-700' },
  content: { bg: 'bg-rose-100', text: 'text-rose-700' },
  global: { bg: 'bg-emerald-100', text: 'text-emerald-700' },
};

export function getCategoryById(categoryId: string): Category | undefined {
  return TOPIC_CATEGORIES[categoryId];
}

export function getSubcategoryById(subcategoryId: string): Subcategory | undefined {
  return CATEGORY_MAP.get(subcategoryId);
}

export function searchCategories(query: string): Subcategory[] {
  const lowerQuery = query.toLowerCase();
  return ALL_SUBCATEGORIES.filter(sub =>
    sub.name.toLowerCase().includes(lowerQuery) ||
    sub.keywords.some(kw => kw.toLowerCase().includes(lowerQuery))
  );
}

export function getAllSubcategories(): Subcategory[] {
  return ALL_SUBCATEGORIES;
}

// Export CATEGORIES array for easier iteration
export const CATEGORIES: Category[] = Object.values(TOPIC_CATEGORIES);
