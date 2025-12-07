"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

// Icons as simple components
const TrendingUpIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

const DollarSignIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const VideoIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const DatabaseIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
  </svg>
);

const AlertTriangleIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const LightbulbIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

interface AnalyticsData {
  overview: {
    totalVideos: number;
    videosThisMonth: number;
    totalDuration: number;
    averageDuration: number;
  };
  costs: {
    totalCost: number;
    costThisMonth: number;
    breakdown: {
      gemini: number;
      tts: number;
      storage: number;
      rendering: number;
    };
    budget: {
      monthly: number;
      used: number;
      remaining: number;
      percentUsed: number;
    };
  };
  usage: {
    geminiTokens: { used: number; limit: number; percentUsed: number };
    ttsCharacters: { used: number; limit: number; percentUsed: number };
    storageGB: { used: number; limit: number; percentUsed: number };
  };
  categories: Array<{ name: string; count: number; percentage: number }>;
  trends: {
    daily: Array<{ date: string; count: number; cost: number }>;
  };
}

interface CostData {
  summary: {
    totalLifetime: number;
    thisMonth: number;
    lastMonth: number;
    budget: number;
    projectedMonthly: number;
  };
  breakdown: {
    current: {
      gemini: { cost: number; tokens: number; limit: number };
      tts: { cost: number; characters: number };
      storage: { cost: number; bytes: number };
      rendering: { cost: number; count: number };
    };
    history: Array<{
      month: string;
      total: number;
      gemini: number;
      tts: number;
      storage: number;
      rendering: number;
    }>;
  };
  optimization: {
    potentialSavings: number;
    recommendations: Array<{
      id: string;
      title: string;
      description: string;
      estimatedSavings: number;
      difficulty: string;
    }>;
  };
}

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [costData, setCostData] = useState<CostData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [analyticsRes, costRes] = await Promise.all([
          fetch("/api/analytics"),
          fetch("/api/analytics/costs"),
        ]);

        if (analyticsRes.ok) {
          const analyticsData = await analyticsRes.json();
          setAnalytics(analyticsData.data);
        }

        if (costRes.ok) {
          const costDataRes = await costRes.json();
          setCostData(costDataRes.data);
        }
      } catch (error) {
        console.error("Failed to fetch analytics:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatCurrency = (amount: number) => {
    if (amount === 0) return "$0.00";
    if (amount < 0.01) return `$${amount.toFixed(4)}`;
    return `$${amount.toFixed(2)}`;
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("ko-KR").format(num);
  };

  const formatBytes = (bytes: number) => {
    const gb = bytes / (1024 * 1024 * 1024);
    return `${gb.toFixed(2)} GB`;
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}시간 ${minutes}분`;
    return `${minutes}분`;
  };

  const getBudgetStatusColor = (percentUsed: number) => {
    if (percentUsed >= 90) return "text-red-500";
    if (percentUsed >= 70) return "text-yellow-500";
    return "text-green-500";
  };

  const getBudgetStatusBadge = (percentUsed: number) => {
    if (percentUsed >= 100) return { variant: "destructive" as const, text: "예산 초과" };
    if (percentUsed >= 90) return { variant: "destructive" as const, text: "위험" };
    if (percentUsed >= 70) return { variant: "secondary" as const, text: "주의" };
    return { variant: "default" as const, text: "정상" };
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
          <div className="h-96 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">분석 및 비용</h1>
          <p className="text-muted-foreground">
            사용량 현황과 비용을 한눈에 확인하세요
          </p>
        </div>
        <Button variant="outline">
          리포트 내보내기
        </Button>
      </div>

      {/* Budget Alert */}
      {analytics && analytics.costs.budget.percentUsed >= 70 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className={`border-l-4 ${
            analytics.costs.budget.percentUsed >= 90
              ? "border-l-red-500 bg-red-50"
              : "border-l-yellow-500 bg-yellow-50"
          }`}>
            <CardContent className="flex items-center gap-3 py-3">
              <AlertTriangleIcon />
              <span className="font-medium">
                월간 예산의 {analytics.costs.budget.percentUsed}%를 사용했습니다.
                {analytics.costs.budget.percentUsed >= 90
                  ? " 예산 한도에 도달하기 전에 사용량을 조절하세요."
                  : " 현재 사용량을 확인하세요."}
              </span>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">이번 달 비용</CardTitle>
              <DollarSignIcon />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {costData ? formatCurrency(costData.summary.thisMonth) : "$0.00"}
              </div>
              <p className="text-xs text-muted-foreground">
                예산 대비 {analytics?.costs.budget.percentUsed || 0}%
              </p>
              <Progress
                value={analytics?.costs.budget.percentUsed || 0}
                className="mt-2 h-2"
              />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">생성 영상</CardTitle>
              <VideoIcon />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {analytics?.overview.videosThisMonth || 0}
              </div>
              <p className="text-xs text-muted-foreground">
                총 {analytics?.overview.totalVideos || 0}개
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">스토리지 사용량</CardTitle>
              <DatabaseIcon />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {analytics?.usage.storageGB.used.toFixed(1) || 0} GB
              </div>
              <p className="text-xs text-muted-foreground">
                {analytics?.usage.storageGB.limit || 10} GB 중
              </p>
              <Progress
                value={analytics?.usage.storageGB.percentUsed || 0}
                className="mt-2 h-2"
              />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">예상 월 비용</CardTitle>
              <TrendingUpIcon />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${
                getBudgetStatusColor(
                  ((costData?.summary.projectedMonthly || 0) / (costData?.summary.budget || 10)) * 100
                )
              }`}>
                {costData ? formatCurrency(costData.summary.projectedMonthly) : "$0.00"}
              </div>
              <Badge {...getBudgetStatusBadge(
                ((costData?.summary.projectedMonthly || 0) / (costData?.summary.budget || 10)) * 100
              )}>
                {getBudgetStatusBadge(
                  ((costData?.summary.projectedMonthly || 0) / (costData?.summary.budget || 10)) * 100
                ).text}
              </Badge>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="costs">비용 상세</TabsTrigger>
          <TabsTrigger value="usage">사용량</TabsTrigger>
          <TabsTrigger value="optimization">최적화</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Cost Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>비용 구성</CardTitle>
                <CardDescription>서비스별 비용 현황</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {analytics && (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Gemini AI</span>
                        <span className="font-medium">
                          {formatCurrency(analytics.costs.breakdown.gemini)}
                        </span>
                      </div>
                      <Progress value={0} className="h-2" />
                      <p className="text-xs text-muted-foreground">
                        무료 한도 내 사용 중 ({formatNumber(analytics.usage.geminiTokens.used)} / 1.5M 토큰)
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>TTS (음성 합성)</span>
                        <span className="font-medium">
                          {formatCurrency(analytics.costs.breakdown.tts)}
                        </span>
                      </div>
                      <Progress
                        value={(analytics.costs.breakdown.tts / analytics.costs.costThisMonth) * 100}
                        className="h-2"
                      />
                      <p className="text-xs text-muted-foreground">
                        {formatNumber(analytics.usage.ttsCharacters.used)} 문자 사용
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>스토리지</span>
                        <span className="font-medium">
                          {formatCurrency(analytics.costs.breakdown.storage)}
                        </span>
                      </div>
                      <Progress
                        value={(analytics.costs.breakdown.storage / analytics.costs.costThisMonth) * 100}
                        className="h-2"
                      />
                      <p className="text-xs text-muted-foreground">
                        {analytics.usage.storageGB.used.toFixed(2)} GB 사용 중
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>렌더링</span>
                        <span className="font-medium">
                          {formatCurrency(analytics.costs.breakdown.rendering)}
                        </span>
                      </div>
                      <Progress value={0} className="h-2" />
                      <p className="text-xs text-muted-foreground">
                        셀프 호스팅 (무료)
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Category Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>카테고리별 영상</CardTitle>
                <CardDescription>주제별 생성 현황</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics?.categories.map((category, index) => (
                    <motion.div
                      key={category.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="space-y-1"
                    >
                      <div className="flex justify-between text-sm">
                        <span>{category.name}</span>
                        <span className="text-muted-foreground">
                          {category.count}개 ({category.percentage}%)
                        </span>
                      </div>
                      <Progress value={category.percentage} className="h-2" />
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Daily Trend */}
          <Card>
            <CardHeader>
              <CardTitle>일별 추이</CardTitle>
              <CardDescription>최근 생성 현황 및 비용</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] flex items-end gap-2">
                {analytics?.trends.daily.map((day, index) => (
                  <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-xs text-muted-foreground">
                      {formatCurrency(day.cost)}
                    </span>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(day.count / 3) * 100}%` }}
                      transition={{ delay: index * 0.1 }}
                      className="w-full bg-primary rounded-t min-h-[20px]"
                      style={{ maxHeight: "120px" }}
                    />
                    <span className="text-xs text-muted-foreground">
                      {day.date.slice(5)}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="costs" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cost History */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>월별 비용 내역</CardTitle>
                <CardDescription>최근 비용 추이</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {costData?.breakdown.history.map((month, index) => (
                    <motion.div
                      key={month.month}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{month.month}</p>
                        <p className="text-sm text-muted-foreground">
                          AI {formatCurrency(month.gemini)} |
                          TTS {formatCurrency(month.tts)} |
                          스토리지 {formatCurrency(month.storage)}
                        </p>
                      </div>
                      <p className="text-lg font-bold">{formatCurrency(month.total)}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Total Summary */}
            <Card>
              <CardHeader>
                <CardTitle>비용 요약</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">총 누적 비용</p>
                  <p className="text-2xl font-bold">
                    {costData ? formatCurrency(costData.summary.totalLifetime) : "$0.00"}
                  </p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">이번 달</p>
                  <p className="text-2xl font-bold">
                    {costData ? formatCurrency(costData.summary.thisMonth) : "$0.00"}
                  </p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">지난 달</p>
                  <p className="text-2xl font-bold">
                    {costData ? formatCurrency(costData.summary.lastMonth) : "$0.00"}
                  </p>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                  <p className="text-sm text-muted-foreground">월 예산</p>
                  <p className="text-2xl font-bold text-primary">
                    {costData ? formatCurrency(costData.summary.budget) : "$10.00"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="usage" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Gemini Usage */}
            <Card>
              <CardHeader>
                <CardTitle>Gemini AI</CardTitle>
                <CardDescription>토큰 사용량</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-4">
                  <p className="text-4xl font-bold">
                    {formatNumber(analytics?.usage.geminiTokens.used || 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    / {formatNumber(analytics?.usage.geminiTokens.limit || 1500000)} 토큰
                  </p>
                </div>
                <Progress
                  value={analytics?.usage.geminiTokens.percentUsed || 0}
                  className="h-3"
                />
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircleIcon />
                  <span className="text-green-600">무료 한도 내 사용 중</span>
                </div>
              </CardContent>
            </Card>

            {/* TTS Usage */}
            <Card>
              <CardHeader>
                <CardTitle>TTS 음성</CardTitle>
                <CardDescription>문자 사용량</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-4">
                  <p className="text-4xl font-bold">
                    {formatNumber(analytics?.usage.ttsCharacters.used || 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    / {formatNumber(analytics?.usage.ttsCharacters.limit || 1000000)} 문자
                  </p>
                </div>
                <Progress
                  value={analytics?.usage.ttsCharacters.percentUsed || 0}
                  className="h-3"
                />
                <div className="text-sm text-muted-foreground">
                  예상 비용: {formatCurrency((analytics?.usage.ttsCharacters.used || 0) * 0.000016)}
                </div>
              </CardContent>
            </Card>

            {/* Storage Usage */}
            <Card>
              <CardHeader>
                <CardTitle>스토리지</CardTitle>
                <CardDescription>저장 공간 사용량</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-4">
                  <p className="text-4xl font-bold">
                    {analytics?.usage.storageGB.used.toFixed(1) || 0}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    / {analytics?.usage.storageGB.limit || 10} GB
                  </p>
                </div>
                <Progress
                  value={analytics?.usage.storageGB.percentUsed || 0}
                  className="h-3"
                />
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircleIcon />
                  <span className="text-green-600">10GB 무료 한도 내</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LightbulbIcon />
                비용 최적화 추천
              </CardTitle>
              <CardDescription>
                예상 절감액: {costData ? formatCurrency(costData.optimization.potentialSavings) : "$0.00"}/월
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {costData?.optimization.recommendations.map((rec, index) => (
                  <motion.div
                    key={rec.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h4 className="font-medium">{rec.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {rec.description}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge variant={
                          rec.difficulty === "easy" ? "default" :
                          rec.difficulty === "medium" ? "secondary" : "outline"
                        }>
                          {rec.difficulty === "easy" ? "쉬움" :
                           rec.difficulty === "medium" ? "보통" : "어려움"}
                        </Badge>
                        <p className="text-sm font-medium text-green-600 mt-1">
                          -{formatCurrency(rec.estimatedSavings)}/월
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card>
            <CardHeader>
              <CardTitle>비용 절감 팁</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900">Gemini 무료 한도 활용</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    월 1.5M 토큰 무료 제공. 대부분의 사용 사례에서 충분합니다.
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-900">Standard TTS 사용</h4>
                  <p className="text-sm text-green-700 mt-1">
                    Neural 대신 Standard 음성 사용 시 75% 비용 절감
                  </p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-medium text-purple-900">배치 처리</h4>
                  <p className="text-sm text-purple-700 mt-1">
                    여러 영상을 한 번에 처리하여 API 오버헤드 최소화
                  </p>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg">
                  <h4 className="font-medium text-orange-900">캐싱 활용</h4>
                  <p className="text-sm text-orange-700 mt-1">
                    공통 문구와 이미지 캐싱으로 중복 API 호출 방지
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
