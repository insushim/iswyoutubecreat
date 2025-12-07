"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  VIDEO_TEMPLATES,
  calculateTotalDuration,
  type VideoTemplate,
} from "@/lib/constants/templates";

function TemplatePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const topic = searchParams.get("topic") || "주제 없음";
  const subcategory = searchParams.get("subcategory");

  const [selectedTemplate, setSelectedTemplate] = useState<string>("educational");

  const templates = Object.values(VIDEO_TEMPLATES);

  const handleContinue = () => {
    router.push(
      `/generate/script?topic=${encodeURIComponent(topic)}&template=${selectedTemplate}${subcategory ? `&subcategory=${subcategory}` : ""}`
    );
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (secs === 0) return `${minutes}분`;
    return `${minutes}분 ${secs}초`;
  };

  const getPaceLabel = (pace: string) => {
    switch (pace) {
      case "fast":
        return "빠름";
      case "dynamic":
        return "역동적";
      case "moderate":
        return "보통";
      case "slow":
        return "느림";
      default:
        return pace;
    }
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
          템플릿 선택
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          <span className="font-medium text-indigo-600">{topic}</span> 주제에
          어울리는 영상 템플릿을 선택하세요
        </p>
      </div>

      {/* Templates Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {templates.map((template) => {
          const totalDuration = calculateTotalDuration(template);
          const isSelected = selectedTemplate === template.id;

          return (
            <Card
              key={template.id}
              className={`cursor-pointer transition-all ${
                isSelected
                  ? "border-2 border-indigo-500 shadow-lg"
                  : "hover:border-indigo-300 hover:shadow-md"
              }`}
              onClick={() => setSelectedTemplate(template.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <span className="text-3xl">{template.icon}</span>
                  {isSelected && (
                    <Badge variant="default" className="text-xs">
                      선택됨
                    </Badge>
                  )}
                </div>
                <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">
                  {template.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500">{template.description}</p>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="h-4 w-4" />
                    <span>{template.targetDuration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Zap className="h-4 w-4" />
                    <span>템포: {getPaceLabel(template.pace)}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-medium text-gray-500 mb-2">
                    구조 ({template.structure.length}개 섹션)
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {template.structure.slice(0, 4).map((section) => (
                      <span
                        key={section.id}
                        className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                      >
                        {section.name}
                      </span>
                    ))}
                    {template.structure.length > 4 && (
                      <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500 dark:bg-gray-800">
                        +{template.structure.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Selected Template Details */}
      {selectedTemplate && (
        <Card className="bg-gradient-to-r from-indigo-500/5 to-purple-500/5">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {VIDEO_TEMPLATES[selectedTemplate].name} 템플릿 구조
            </h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {VIDEO_TEMPLATES[selectedTemplate].structure.map(
                (section, index) => (
                  <div
                    key={section.id}
                    className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-xs font-medium text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300">
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {section.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDuration(section.duration)}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.back()}>
          취소
        </Button>
        <Button onClick={handleContinue}>
          스크립트 생성
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default function TemplatePage() {
  return (
    <Suspense fallback={<div>로딩 중...</div>}>
      <TemplatePageContent />
    </Suspense>
  );
}
