"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES, getAllSubcategories, type Subcategory } from "@/lib/constants/categories";
import { TEMPLATES } from "@/lib/constants/templates";

// Icons
const PlusIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

const TrashIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const PlayIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const UploadIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

const SparklesIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

interface BatchItem {
  id: string;
  topic: string;
  category: string;
  subcategory: string;
  template: string;
  status: "pending" | "processing" | "completed" | "failed";
}

export default function BatchPage() {
  const [items, setItems] = useState<BatchItem[]>([]);
  const [bulkTopics, setBulkTopics] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("educational");
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const allSubcategories = getAllSubcategories();

  const addItem = () => {
    if (!selectedCategory || !selectedSubcategory) return;

    const subcategory = allSubcategories.find(
      (s) => s.id === selectedSubcategory
    );

    const newItem: BatchItem = {
      id: `item-${Date.now()}`,
      topic: subcategory?.name || "",
      category: selectedCategory,
      subcategory: selectedSubcategory,
      template: selectedTemplate,
      status: "pending",
    };

    setItems([...items, newItem]);
  };

  const addBulkItems = () => {
    if (!bulkTopics.trim() || !selectedCategory) return;

    const topics = bulkTopics
      .split("\n")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const newItems: BatchItem[] = topics.map((topic, index) => ({
      id: `item-${Date.now()}-${index}`,
      topic,
      category: selectedCategory,
      subcategory: selectedSubcategory || "custom",
      template: selectedTemplate,
      status: "pending",
    }));

    setItems([...items, ...newItems]);
    setBulkTopics("");
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const clearAll = () => {
    setItems([]);
    setProgress(0);
  };

  const startBatch = async () => {
    if (items.length === 0) return;

    setIsProcessing(true);
    setProgress(0);

    try {
      const response = await fetch("/api/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            topic: item.topic,
            category: item.category,
            subcategory: item.subcategory,
            template: item.template,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to start batch");
      }

      // Simulate progress for demo
      const totalItems = items.length;
      for (let i = 0; i < totalItems; i++) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setItems((prev) =>
          prev.map((item, index) =>
            index === i ? { ...item, status: "processing" } : item
          )
        );

        await new Promise((resolve) => setTimeout(resolve, 2000));
        setItems((prev) =>
          prev.map((item, index) =>
            index === i ? { ...item, status: "completed" } : item
          )
        );

        setProgress(((i + 1) / totalItems) * 100);
      }
    } catch (error) {
      console.error("Batch error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const estimatedCost = items.length * 0.025; // ~$0.025 per video
  const estimatedTime = items.length * 3; // ~3 minutes per video

  const getStatusColor = (status: BatchItem["status"]) => {
    switch (status) {
      case "pending":
        return "bg-gray-100 text-gray-600";
      case "processing":
        return "bg-blue-100 text-blue-600";
      case "completed":
        return "bg-green-100 text-green-600";
      case "failed":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusText = (status: BatchItem["status"]) => {
    switch (status) {
      case "pending":
        return "대기 중";
      case "processing":
        return "처리 중";
      case "completed":
        return "완료";
      case "failed":
        return "실패";
      default:
        return status;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">배치 생성</h1>
          <p className="text-muted-foreground">
            여러 영상을 한 번에 생성하세요
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={clearAll} disabled={isProcessing}>
            전체 삭제
          </Button>
          <Button onClick={startBatch} disabled={isProcessing || items.length === 0}>
            {isProcessing ? (
              <>처리 중...</>
            ) : (
              <>
                <PlayIcon />
                배치 시작 ({items.length}개)
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Progress */}
      {isProcessing && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardContent className="py-4">
              <div className="flex justify-between text-sm mb-2">
                <span>진행 상황</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add Items */}
        <div className="lg:col-span-1 space-y-4">
          {/* Quick Add */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">빠른 추가</CardTitle>
              <CardDescription>
                카테고리에서 주제를 선택하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>카테고리</Label>
                <Select
                  value={selectedCategory}
                  onValueChange={(value) => {
                    setSelectedCategory(value);
                    setSelectedSubcategory("");
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="카테고리 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.icon} {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedCategory && (
                <div className="space-y-2">
                  <Label>세부 주제</Label>
                  <Select
                    value={selectedSubcategory}
                    onValueChange={setSelectedSubcategory}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="주제 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.find((c) => c.id === selectedCategory)?.subcategories.map(
                        (sub) => (
                          <SelectItem key={sub.id} value={sub.id}>
                            {sub.name}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-2">
                <Label>템플릿</Label>
                <Select
                  value={selectedTemplate}
                  onValueChange={setSelectedTemplate}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="템플릿 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {TEMPLATES.map((template) => (
                      <SelectItem key={template.id} value={template.id}>
                        {template.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                className="w-full"
                onClick={addItem}
                disabled={!selectedCategory || !selectedSubcategory}
              >
                <PlusIcon />
                항목 추가
              </Button>
            </CardContent>
          </Card>

          {/* Bulk Add */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">대량 추가</CardTitle>
              <CardDescription>
                여러 주제를 한 줄에 하나씩 입력하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>주제 목록</Label>
                <Textarea
                  placeholder="시간 관리의 비밀&#10;성공하는 사람들의 습관&#10;자기 계발을 위한 독서법"
                  value={bulkTopics}
                  onChange={(e) => setBulkTopics(e.target.value)}
                  rows={5}
                />
              </div>

              <Button
                className="w-full"
                variant="outline"
                onClick={addBulkItems}
                disabled={!bulkTopics.trim() || !selectedCategory}
              >
                <UploadIcon />
                대량 추가
              </Button>
            </CardContent>
          </Card>

          {/* AI Suggest */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <SparklesIcon />
                AI 추천
              </CardTitle>
              <CardDescription>
                인기 있는 주제를 자동으로 추천받으세요
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                className="w-full"
                variant="secondary"
                disabled={!selectedCategory}
              >
                <SparklesIcon />
                추천 받기
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Item List */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-lg">생성 대기열</CardTitle>
                  <CardDescription>
                    {items.length}개 항목 | 예상 비용: ${estimatedCost.toFixed(2)} |
                    예상 시간: {estimatedTime}분
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {items.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <p className="text-lg mb-2">대기열이 비어있습니다</p>
                  <p className="text-sm">왼쪽에서 주제를 추가하세요</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  <AnimatePresence>
                    {items.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ delay: index * 0.05 }}
                        className={`p-3 border rounded-lg flex items-center justify-between ${
                          item.status === "processing"
                            ? "border-blue-300 bg-blue-50"
                            : item.status === "completed"
                            ? "border-green-300 bg-green-50"
                            : item.status === "failed"
                            ? "border-red-300 bg-red-50"
                            : ""
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-muted-foreground w-6">
                            {index + 1}
                          </span>
                          <div>
                            <p className="font-medium">{item.topic}</p>
                            <div className="flex gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {CATEGORIES.find((c) => c.id === item.category)?.name}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {TEMPLATES.find((t) => t.id === item.template)?.name}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(item.status)}>
                            {item.status === "processing" && (
                              <span className="animate-spin mr-1">⏳</span>
                            )}
                            {getStatusText(item.status)}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(item.id)}
                            disabled={isProcessing}
                          >
                            <TrashIcon />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Estimated Summary */}
      {items.length > 0 && (
        <Card>
          <CardContent className="py-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold">{items.length}</p>
                <p className="text-sm text-muted-foreground">총 영상</p>
              </div>
              <div>
                <p className="text-2xl font-bold">${estimatedCost.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">예상 비용</p>
              </div>
              <div>
                <p className="text-2xl font-bold">{estimatedTime}분</p>
                <p className="text-sm text-muted-foreground">예상 시간</p>
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {items.filter((i) => i.status === "completed").length}
                </p>
                <p className="text-sm text-muted-foreground">완료</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
