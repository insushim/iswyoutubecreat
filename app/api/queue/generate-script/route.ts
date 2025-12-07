import { NextRequest, NextResponse } from "next/server";
import { verifySignature, QueueJob, ScriptGenerationData } from "@/lib/queue/qstash-client";
import { generateScript, combineScriptSections } from "@/lib/ai/gemini/script-generator";
import { cacheScript, createHash } from "@/lib/cache/redis-client";

export async function POST(request: NextRequest) {
  try {
    // Verify QStash signature in production
    const signature = request.headers.get("upstash-signature") || "";
    const body = await request.text();

    if (process.env.NODE_ENV === "production" && !verifySignature(signature, body)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const job: QueueJob<ScriptGenerationData> = JSON.parse(body);
    const { videoId, topic, category, subcategory, template, platform } = job.data;

    console.log(`Processing script generation job: ${job.id}`);

    // Generate script using Gemini
    const additionalContext = `카테고리: ${category}, 세부 주제: ${subcategory}, 플랫폼: ${platform}`;
    const script = await generateScript(topic, template, additionalContext);

    // Combine sections into full script
    const fullScript = combineScriptSections(script.sections);

    // Cache the script
    const scriptHash = createHash(`${topic}-${template}-${platform}`);
    await cacheScript(scriptHash, fullScript, {
      videoId,
      topic,
      template,
      platform,
      generatedAt: new Date().toISOString(),
    });

    // In production, update database and trigger next job
    // await prisma.video.update({ where: { id: videoId }, data: { script: fullScript, status: 'script_ready' } });
    // await enqueueAudioGeneration({ videoId, script: fullScript, voiceId: 'ko-KR-Wavenet-A' });

    console.log(`Script generation completed for job: ${job.id}`);

    return NextResponse.json({
      success: true,
      data: {
        jobId: job.id,
        videoId,
        scriptLength: fullScript.length,
        sections: script.sections.length,
      },
    });
  } catch (error) {
    console.error("Script generation job error:", error);
    return NextResponse.json(
      { error: "Script generation failed" },
      { status: 500 }
    );
  }
}
