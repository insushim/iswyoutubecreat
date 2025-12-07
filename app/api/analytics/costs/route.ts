import { NextRequest, NextResponse } from "next/server";

// Mock cost tracking data
const mockCostData = {
  summary: {
    totalLifetime: 15.67,
    thisMonth: 1.2,
    lastMonth: 2.45,
    budget: 10,
    projectedMonthly: 2.4,
  },
  breakdown: {
    current: {
      gemini: { cost: 0, tokens: 450000, limit: 1500000 },
      tts: { cost: 1.15, characters: 72000 },
      storage: { cost: 0.05, bytes: 2254857830 },
      rendering: { cost: 0, count: 12 },
    },
    history: [
      {
        month: "2024-01",
        total: 1.2,
        gemini: 0,
        tts: 1.15,
        storage: 0.05,
        rendering: 0,
      },
      {
        month: "2023-12",
        total: 2.45,
        gemini: 0,
        tts: 2.35,
        storage: 0.1,
        rendering: 0,
      },
    ],
  },
  alerts: {
    warnings: [],
    critical: [],
  },
  optimization: {
    potentialSavings: 0.5,
    recommendations: [
      {
        id: "cache-common-phrases",
        title: "공통 문구 캐싱",
        description: "자주 사용되는 아웃트로 문구를 캐싱하면 TTS 비용을 절감할 수 있습니다.",
        estimatedSavings: 0.3,
        difficulty: "easy",
      },
      {
        id: "batch-processing",
        title: "배치 처리 활용",
        description: "여러 영상을 한 번에 처리하면 API 호출 오버헤드를 줄일 수 있습니다.",
        estimatedSavings: 0.2,
        difficulty: "medium",
      },
    ],
  },
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get("period") || "month";

    return NextResponse.json({
      success: true,
      data: mockCostData,
    });
  } catch (error) {
    console.error("Cost analytics error:", error);
    return NextResponse.json(
      { error: "Failed to fetch cost analytics" },
      { status: 500 }
    );
  }
}

// Track a new cost event
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, amount, metadata } = body;

    if (!type || amount === undefined) {
      return NextResponse.json(
        { error: "type and amount are required" },
        { status: 400 }
      );
    }

    // In production, save to database
    const costEvent = {
      id: `cost-${Date.now()}`,
      type,
      amount,
      metadata,
      createdAt: new Date().toISOString(),
    };

    // Check budget alerts
    const currentMonthCost = mockCostData.summary.thisMonth + amount;
    const budgetPercentage = (currentMonthCost / mockCostData.summary.budget) * 100;

    const alerts = [];
    if (budgetPercentage >= 90) {
      alerts.push({
        type: "critical",
        message: `월간 예산의 ${budgetPercentage.toFixed(1)}%를 사용했습니다.`,
      });
    } else if (budgetPercentage >= 70) {
      alerts.push({
        type: "warning",
        message: `월간 예산의 ${budgetPercentage.toFixed(1)}%를 사용했습니다.`,
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        event: costEvent,
        currentMonthTotal: currentMonthCost,
        budgetPercentage,
        alerts,
      },
    });
  } catch (error) {
    console.error("Cost tracking error:", error);
    return NextResponse.json(
      { error: "Failed to track cost" },
      { status: 500 }
    );
  }
}
