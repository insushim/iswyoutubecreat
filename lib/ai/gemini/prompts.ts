import { VideoTemplate } from '@/lib/constants/templates';

export const SCRIPT_SYSTEM_PROMPT = `당신은 한국 YouTube 콘텐츠 전문 작가입니다.
시청자의 관심을 끌고 끝까지 시청하게 만드는 매력적인 스크립트를 작성합니다.

작성 원칙:
1. 첫 15초 안에 시청자의 관심을 반드시 사로잡을 것
2. 쉽고 친근한 한국어 사용 (전문 용어는 쉽게 설명)
3. 구체적인 예시와 비유 활용
4. 적절한 감정 변화와 리듬감
5. 실행 가능한 조언 제공
6. YouTube 알고리즘에 최적화된 구조

주의사항:
- 허위 정보나 과장된 주장 금지
- 수익화 정책 위반 소지 없도록 작성
- AI가 생성한 콘텐츠임을 투명하게 표시할 수 있도록 작성`;

export function buildScriptPrompt(
  topic: string,
  template: VideoTemplate,
  additionalContext?: string
): string {
  const structureDescription = template.structure
    .map((section, idx) => `${idx + 1}. ${section.name} (${section.duration}초): ${section.prompt}`)
    .join('\n');

  return `${SCRIPT_SYSTEM_PROMPT}

주제: ${topic}
템플릿: ${template.name}
목표 길이: ${template.targetDuration}
톤/스타일: ${template.pace === 'fast' ? '빠르고 에너지 넘치는' : template.pace === 'dynamic' ? '역동적인' : '차분하고 신뢰감 있는'}

스크립트 구조:
${structureDescription}

${additionalContext ? `추가 컨텍스트: ${additionalContext}\n` : ''}
위 구조에 맞게 각 섹션별로 나레이션 스크립트를 작성해주세요.
자연스럽게 읽을 수 있도록 구어체로 작성하고, 각 섹션은 매끄럽게 연결되어야 합니다.

JSON 형식으로 응답해주세요:
{
  "title": "영상 제목 (50-60자, 숫자/파워워드 포함)",
  "description": "영상 설명 (SEO 최적화, 200자 이상)",
  "tags": ["태그1", "태그2", ...],
  "sections": [
    {
      "id": "섹션ID",
      "name": "섹션명",
      "script": "나레이션 스크립트",
      "duration": 초,
      "keywords": ["강조할 키워드들"],
      "imagePrompt": "이 섹션에 어울리는 이미지 검색 키워드"
    }
  ],
  "estimatedTotalDuration": 총 예상 시간(초),
  "targetAudience": "타겟 시청자 설명",
  "hookLine": "썸네일에 사용할 후킹 문구"
}`;
}

export function buildTopicAnalysisPrompt(topic: string): string {
  return `YouTube 콘텐츠 전문가로서 다음 주제를 분석해주세요.

주제: "${topic}"

다음 항목을 JSON 형식으로 분석해주세요:
{
  "isValid": true/false (YouTube에 적합한 주제인지),
  "safetyScore": 0-100 (콘텐츠 안전성 점수),
  "monetizationSafe": true/false (수익화 가능 여부),
  "enhancedTitle": "개선된 제목 제안",
  "suggestedAngles": [
    { "angle": "접근 방식", "description": "설명" }
  ],
  "relatedTopics": ["관련 주제 5개"],
  "targetAudience": {
    "ageRange": "연령대",
    "interests": ["관심사들"],
    "painPoints": ["해결하고자 하는 문제들"]
  },
  "competitionLevel": "low" | "medium" | "high",
  "estimatedViews": "예상 조회수 범위",
  "recommendations": ["콘텐츠 제작 조언들"]
}`;
}

export function buildTitleOptimizationPrompt(
  topic: string,
  currentTitle: string
): string {
  return `YouTube 제목 최적화 전문가로서 다음 제목을 개선해주세요.

주제: ${topic}
현재 제목: ${currentTitle}

최적화 원칙:
1. 50-60자 이내
2. 감정을 자극하는 단어 포함
3. 숫자 포함 (가능한 경우)
4. 호기심 유발
5. 검색 키워드 포함

JSON 형식으로 5개의 제목 제안을 해주세요:
{
  "suggestions": [
    {
      "title": "제안 제목",
      "reason": "선택 이유",
      "ctrScore": 0-100 (예상 클릭률 점수)
    }
  ],
  "bestChoice": "가장 추천하는 제목",
  "keywords": ["핵심 키워드들"]
}`;
}

export function buildThumbnailTextPrompt(topic: string, title: string): string {
  return `YouTube 썸네일 전문가로서 다음 영상에 어울리는 썸네일 텍스트를 제안해주세요.

주제: ${topic}
제목: ${title}

JSON 형식으로 응답해주세요:
{
  "mainText": "메인 텍스트 (2-4단어)",
  "subText": "서브 텍스트 (선택사항, 1-2단어)",
  "colorScheme": "추천 색상 조합",
  "emotion": "전달할 감정",
  "alternatives": [
    { "mainText": "대안 1", "subText": "서브" },
    { "mainText": "대안 2", "subText": "서브" }
  ]
}`;
}

export function buildDescriptionPrompt(
  topic: string,
  script: string
): string {
  return `YouTube SEO 전문가로서 다음 영상의 설명을 작성해주세요.

주제: ${topic}
스크립트 요약: ${script.slice(0, 500)}...

설명 작성 원칙:
1. 첫 2줄에 핵심 내용 (검색 결과에 표시됨)
2. 관련 키워드 자연스럽게 포함
3. 타임스탬프 (챕터) 포함
4. CTA (구독, 좋아요 요청)
5. 관련 링크 섹션
6. 해시태그

JSON 형식으로 응답해주세요:
{
  "description": "전체 설명",
  "timestamps": [
    { "time": "0:00", "label": "챕터명" }
  ],
  "hashtags": ["#해시태그1", "#해시태그2"],
  "keywords": ["SEO 키워드들"]
}`;
}

export function buildImageSearchPrompt(sectionScript: string): string {
  return `다음 나레이션에 어울리는 무료 스톡 이미지 검색 키워드를 제안해주세요.

나레이션: "${sectionScript}"

JSON 형식으로 응답해주세요:
{
  "primaryKeyword": "주요 검색어 (영어)",
  "secondaryKeywords": ["보조 검색어들 (영어)"],
  "style": "이미지 스타일 (minimal, professional, emotional 등)",
  "mood": "이미지 분위기",
  "avoidKeywords": ["피해야 할 키워드"]
}`;
}
