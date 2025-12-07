import { NextRequest, NextResponse } from "next/server";
import { verifySignature, QueueJob, AudioGenerationData } from "@/lib/queue/qstash-client";
import { synthesizeSpeech } from "@/lib/tts/tts-client";
import { uploadAudio } from "@/lib/storage/r2-client";
import { cacheTTSAudio, createHash } from "@/lib/cache/redis-client";

export async function POST(request: NextRequest) {
  try {
    // Verify QStash signature in production
    const signature = request.headers.get("upstash-signature") || "";
    const body = await request.text();

    if (process.env.NODE_ENV === "production" && !verifySignature(signature, body)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const job: QueueJob<AudioGenerationData> = JSON.parse(body);
    const { videoId, script, voiceId, speed, pitch } = job.data;

    console.log(`Processing audio generation job: ${job.id}`);

    // Check cache first
    const textHash = createHash(`${script}-${voiceId}`);

    // Generate audio using TTS
    const audioResult = await synthesizeSpeech({
      text: script,
      voiceId,
      speakingRate: speed || 1.0,
      pitch: pitch || 0,
    });

    // Upload audio to R2
    const audioUrl = await uploadAudio(
      videoId,
      Buffer.from(audioResult.audioContent),
      "mp3"
    );

    // Estimate duration based on character count (roughly 150 chars per minute for Korean)
    const estimatedDuration = Math.ceil((audioResult.characterCount / 150) * 60);

    // Cache the audio reference
    await cacheTTSAudio(textHash, audioUrl, {
      voiceId,
      duration: estimatedDuration,
    });

    // In production, update database and trigger next job
    // await prisma.video.update({ where: { id: videoId }, data: { audioUrl, audioDuration: estimatedDuration, status: 'audio_ready' } });
    // await enqueueImageSearch({ videoId, sections: scriptSections });

    console.log(`Audio generation completed for job: ${job.id}`);

    return NextResponse.json({
      success: true,
      data: {
        jobId: job.id,
        videoId,
        audioUrl,
        duration: estimatedDuration,
      },
    });
  } catch (error) {
    console.error("Audio generation job error:", error);
    return NextResponse.json(
      { error: "Audio generation failed" },
      { status: 500 }
    );
  }
}
