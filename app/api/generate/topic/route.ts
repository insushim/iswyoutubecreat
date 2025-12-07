import { NextRequest, NextResponse } from "next/server";
import { analyzeTopic, validateCustomTopic, generateRelatedTopics } from "@/lib/ai/gemini/topic-analyzer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topic, action } = body;

    if (!topic) {
      return NextResponse.json(
        { error: "topic is required" },
        { status: 400 }
      );
    }

    switch (action) {
      case "analyze": {
        const analysis = await analyzeTopic(topic);
        return NextResponse.json({
          success: true,
          data: analysis,
        });
      }

      case "validate": {
        const validation = await validateCustomTopic(topic);
        return NextResponse.json({
          success: true,
          data: validation,
        });
      }

      case "related": {
        const count = body.count || 5;
        const related = await generateRelatedTopics(topic, count);
        return NextResponse.json({
          success: true,
          data: { relatedTopics: related },
        });
      }

      default:
        // Default to full analysis
        const fullAnalysis = await analyzeTopic(topic);
        return NextResponse.json({
          success: true,
          data: fullAnalysis,
        });
    }
  } catch (error) {
    console.error("Topic analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze topic" },
      { status: 500 }
    );
  }
}
