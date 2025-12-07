import { NextRequest, NextResponse } from "next/server";

// Mock analytics data - replace with actual database queries
const mockAnalytics = {
  overview: {
    totalVideos: 24,
    videosThisMonth: 12,
    totalDuration: 7200, // seconds
    averageDuration: 300, // seconds
  },
  costs: {
    totalCost: 3.45,
    costThisMonth: 1.2,
    breakdown: {
      gemini: 0,
      tts: 1.15,
      storage: 0.05,
      rendering: 0,
    },
    budget: {
      monthly: 10,
      used: 1.2,
      remaining: 8.8,
      percentUsed: 12,
    },
  },
  usage: {
    geminiTokens: {
      used: 450000,
      limit: 1500000,
      percentUsed: 30,
    },
    ttsCharacters: {
      used: 72000,
      limit: 1000000,
      percentUsed: 7.2,
    },
    storageGB: {
      used: 2.1,
      limit: 10,
      percentUsed: 21,
    },
  },
  categories: [
    { name: "자기계발", count: 8, percentage: 33 },
    { name: "생산성", count: 5, percentage: 21 },
    { name: "재테크", count: 4, percentage: 17 },
    { name: "건강/웰빙", count: 4, percentage: 17 },
    { name: "비즈니스", count: 3, percentage: 12 },
  ],
  trends: {
    daily: [
      { date: "2024-01-10", count: 2, cost: 0.15 },
      { date: "2024-01-11", count: 1, cost: 0.08 },
      { date: "2024-01-12", count: 3, cost: 0.22 },
      { date: "2024-01-13", count: 2, cost: 0.18 },
      { date: "2024-01-14", count: 2, cost: 0.19 },
      { date: "2024-01-15", count: 2, cost: 0.17 },
    ],
  },
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const section = searchParams.get("section");
    const timeRange = searchParams.get("timeRange") || "month";

    // Return specific section or all analytics
    if (section) {
      const sectionData = mockAnalytics[section as keyof typeof mockAnalytics];
      if (!sectionData) {
        return NextResponse.json(
          { error: `Unknown section: ${section}` },
          { status: 400 }
        );
      }
      return NextResponse.json({
        success: true,
        data: sectionData,
      });
    }

    return NextResponse.json({
      success: true,
      data: mockAnalytics,
    });
  } catch (error) {
    console.error("Analytics error:", error);
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}
