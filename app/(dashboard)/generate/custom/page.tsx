"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

export default function CustomTopicPage() {
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<{
    isValid: boolean;
    enhancedTitle: string;
    suggestedAngles: { angle: string; description: string }[];
    relatedTopics: string[];
    recommendations: string[];
  } | null>(null);

  const handleAnalyze = async () => {
    if (!topic.trim() || topic.length < 10) return;

    setIsAnalyzing(true);

    // Simulate API call - replace with actual API
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setAnalysis({
      isValid: true,
      enhancedTitle: `${topic} - 당신의 인생을 바꿀 핵심 전략`,
      suggestedAngles: [
        {
          angle: "실용적 접근",
          description: "바로 적용할 수 있는 구체적인 방법 제시",
        },
        {
          angle: "스토리텔링",
          description: "성공 사례와 경험담을 통한 공감 유도",
        },
        {
          angle: "과학적 근거",
          description: "연구 결과와 데이터를 기반으로 설명",
        },
      ],
      relatedTopics: [
        "습관 형성의 과학",
        "목표 달성 전략",
        "동기부여 유지 방법",
        "자기계발 루틴",
        "성공하는 사람들의 특징",
      ],
      recommendations: [
        "시청자가 공감할 수 있는 문제 상황으로 시작하세요",
        "숫자나 구체적인 기간을 포함하면 클릭률이 높아집니다",
        "실천 가능한 액션 아이템을 반드시 포함하세요",
      ],
    });

    setIsAnalyzing(false);
  };

  const handleContinue = () => {
    const finalTopic = analysis?.enhancedTitle || topic;
    router.push(
      `/generate/template?topic=${encodeURIComponent(finalTopic)}&custom=true`
    );
  };

  const handleSelectAngle = (angle: string) => {
    const enhancedTopic = `${topic} - ${angle}`;
    router.push(
      `/generate/template?topic=${encodeURIComponent(enhancedTopic)}&custom=true`
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <Button
          variant="ghost"
          size="sm"
          className="mb-4"
          onClick={() => router.back()}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          뒤로
        </Button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          커스텀 주제 입력
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          원하는 주제를 자유롭게 입력하세요. AI가 분석하고 최적화해드립니다.
        </p>
      </div>

      {/* Input */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="topic">영상 주제</Label>
              <Textarea
                id="topic"
                placeholder="예: 아침 루틴으로 생산성 높이는 방법, 투자 초보자를 위한 가이드, 스트레스 관리 팁..."
                className="mt-2 min-h-[120px]"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                maxLength={200}
              />
              <div className="mt-2 flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  최소 10자, 최대 200자
                </p>
                <p className="text-sm text-gray-500">{topic.length}/200</p>
              </div>
            </div>

            <Button
              onClick={handleAnalyze}
              disabled={topic.length < 10 || isAnalyzing}
              className="w-full"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  분석 중...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  AI 분석하기
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {analysis && (
        <div className="space-y-6">
          {/* Enhanced Title */}
          <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-300">
                <Sparkles className="h-5 w-5" />
                AI 추천 제목
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-medium text-gray-900 dark:text-white">
                {analysis.enhancedTitle}
              </p>
              <Button
                className="mt-4"
                onClick={handleContinue}
              >
                이 제목으로 진행
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          {/* Suggested Angles */}
          <Card>
            <CardHeader>
              <CardTitle>추천 접근 방식</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                {analysis.suggestedAngles.map((angle, index) => (
                  <div
                    key={index}
                    className="cursor-pointer rounded-lg border border-gray-200 p-4 transition-all hover:border-indigo-300 hover:shadow-md dark:border-gray-800"
                    onClick={() => handleSelectAngle(angle.angle)}
                  >
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {angle.angle}
                    </h4>
                    <p className="mt-1 text-sm text-gray-500">
                      {angle.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Related Topics */}
          <Card>
            <CardHeader>
              <CardTitle>관련 주제</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {analysis.relatedTopics.map((relatedTopic, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="cursor-pointer hover:bg-indigo-100 dark:hover:bg-indigo-900"
                    onClick={() =>
                      router.push(
                        `/generate/template?topic=${encodeURIComponent(relatedTopic)}&custom=true`
                      )
                    }
                  >
                    {relatedTopic}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>콘텐츠 제작 팁</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {analysis.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-medium text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300">
                      {index + 1}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400">
                      {rec}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.back()}>
          취소
        </Button>
        <Button
          onClick={handleContinue}
          disabled={topic.length < 10}
        >
          다음 단계
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
