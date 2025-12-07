import { generateJSON } from './client';
import { buildScriptPrompt, buildDescriptionPrompt } from './prompts';
import { VideoTemplate, getTemplateById } from '@/lib/constants/templates';

export interface ScriptSection {
  id: string;
  name: string;
  script: string;
  duration: number;
  keywords: string[];
  imagePrompt: string;
}

export interface GeneratedScript {
  title: string;
  description: string;
  tags: string[];
  sections: ScriptSection[];
  estimatedTotalDuration: number;
  targetAudience: string;
  hookLine: string;
}

export interface DescriptionResult {
  description: string;
  timestamps: { time: string; label: string }[];
  hashtags: string[];
  keywords: string[];
}

export async function generateScript(
  topic: string,
  templateId: string,
  additionalContext?: string
): Promise<GeneratedScript> {
  const template = getTemplateById(templateId);
  if (!template) {
    throw new Error(`Template not found: ${templateId}`);
  }

  const prompt = buildScriptPrompt(topic, template, additionalContext);

  const result = await generateJSON<GeneratedScript>(prompt, {
    temperature: 0.8,
  });

  // Validate and ensure all sections have required fields
  result.sections = result.sections.map((section, index) => ({
    id: section.id || template.structure[index]?.id || `section-${index}`,
    name: section.name || template.structure[index]?.name || `섹션 ${index + 1}`,
    script: section.script || '',
    duration: section.duration || template.structure[index]?.duration || 30,
    keywords: section.keywords || [],
    imagePrompt: section.imagePrompt || topic,
  }));

  return result;
}

export async function regenerateSection(
  topic: string,
  sectionId: string,
  currentScript: string,
  feedback?: string
): Promise<ScriptSection> {
  const prompt = `다음 스크립트 섹션을 개선해주세요.

주제: ${topic}
섹션 ID: ${sectionId}
현재 스크립트: ${currentScript}
${feedback ? `개선 요청: ${feedback}` : '더 흥미롭고 자연스럽게 개선해주세요.'}

JSON 형식으로 응답해주세요:
{
  "id": "${sectionId}",
  "name": "섹션명",
  "script": "개선된 스크립트",
  "duration": 예상 시간(초),
  "keywords": ["강조 키워드"],
  "imagePrompt": "이미지 검색 키워드"
}`;

  return generateJSON<ScriptSection>(prompt, { temperature: 0.9 });
}

export async function generateDescription(
  topic: string,
  script: string
): Promise<DescriptionResult> {
  const prompt = buildDescriptionPrompt(topic, script);
  return generateJSON<DescriptionResult>(prompt);
}

export async function generateAlternativeTitles(
  topic: string,
  currentTitle: string
): Promise<{ titles: string[]; best: string }> {
  const prompt = `다음 YouTube 영상의 대안 제목 5개를 제안해주세요.

주제: ${topic}
현재 제목: ${currentTitle}

제목 작성 원칙:
- 50-60자 이내
- 감정을 자극하는 단어 포함
- 숫자 포함 권장
- 호기심 유발

JSON 형식으로 응답해주세요:
{
  "titles": ["제목1", "제목2", "제목3", "제목4", "제목5"],
  "best": "가장 추천하는 제목",
  "reason": "추천 이유"
}`;

  const result = await generateJSON<{
    titles: string[];
    best: string;
    reason: string;
  }>(prompt);

  return { titles: result.titles, best: result.best };
}

export async function estimateScriptDuration(script: string): Promise<number> {
  // Korean speech rate: approximately 3-4 characters per second
  // Average: 3.5 characters per second
  const cleanScript = script.replace(/\s+/g, ' ').trim();
  const characterCount = cleanScript.length;
  const estimatedSeconds = Math.ceil(characterCount / 3.5);
  return estimatedSeconds;
}

export function combineScriptSections(sections: ScriptSection[]): string {
  return sections.map(s => s.script).join('\n\n');
}
