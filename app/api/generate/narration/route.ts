import { NextRequest, NextResponse } from "next/server";
import { synthesizeSpeech, synthesizeLongText, estimateTTSCost } from "@/lib/tts/client";
import { scriptToSSML } from "@/lib/tts/ssml-builder";
import { getVoiceById } from "@/lib/constants/voices";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { script, voiceId, options } = body;

    if (!script || !voiceId) {
      return NextResponse.json(
        { error: "script and voiceId are required" },
        { status: 400 }
      );
    }

    // Validate voice
    const voice = getVoiceById(voiceId);
    if (!voice) {
      return NextResponse.json(
        { error: `Voice not found: ${voiceId}` },
        { status: 400 }
      );
    }

    // Estimate cost first
    const costEstimate = await estimateTTSCost(script, voiceId);

    // Check if this is just a cost estimate request
    if (body.estimateOnly) {
      return NextResponse.json({
        success: true,
        data: {
          characterCount: costEstimate.characterCount,
          estimatedCost: costEstimate.estimatedCost,
          voice: voice,
        },
      });
    }

    // Convert to SSML for better pronunciation
    const useSSML = options?.useSSML !== false;
    const textToSynthesize = useSSML ? scriptToSSML(script) : script;

    // For long texts, use chunked synthesis
    if (script.length > 4500) {
      const chunks = await synthesizeLongText(script, voiceId, {
        speakingRate: options?.speakingRate,
        pitch: options?.pitch,
        volumeGainDb: options?.volumeGainDb,
        useSSML,
      });

      return NextResponse.json({
        success: true,
        data: {
          audioChunks: chunks.map((c) => ({
            audioContent: c.audioContent,
            characterCount: c.characterCount,
          })),
          totalCharacterCount: chunks.reduce((acc, c) => acc + c.characterCount, 0),
          totalEstimatedCost: chunks.reduce((acc, c) => acc + c.estimatedCost, 0),
          voice: voice,
        },
      });
    }

    // Single synthesis for shorter texts
    const result = await synthesizeSpeech({
      text: textToSynthesize,
      voiceId,
      speakingRate: options?.speakingRate,
      pitch: options?.pitch,
      volumeGainDb: options?.volumeGainDb,
      useSSML,
    });

    return NextResponse.json({
      success: true,
      data: {
        audioContent: result.audioContent,
        characterCount: result.characterCount,
        estimatedCost: result.estimatedCost,
        voice: voice,
      },
    });
  } catch (error) {
    console.error("Narration generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate narration" },
      { status: 500 }
    );
  }
}
