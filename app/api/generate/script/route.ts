import { NextRequest, NextResponse } from "next/server";
import { generateScript, GeneratedScript } from "@/lib/ai/gemini/script-generator";
import { analyzeTopic } from "@/lib/ai/gemini/topic-analyzer";
import { getTemplateById } from "@/lib/constants/templates";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topic, templateId, additionalContext } = body;

    if (!topic || !templateId) {
      return NextResponse.json(
        { error: "topic and templateId are required" },
        { status: 400 }
      );
    }

    // Validate template exists
    const template = getTemplateById(templateId);
    if (!template) {
      return NextResponse.json(
        { error: `Template not found: ${templateId}` },
        { status: 400 }
      );
    }

    // Generate script using Gemini
    const script = await generateScript(topic, templateId, additionalContext);

    return NextResponse.json({
      success: true,
      data: script,
    });
  } catch (error) {
    console.error("Script generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate script" },
      { status: 500 }
    );
  }
}
