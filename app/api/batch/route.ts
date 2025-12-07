import { NextRequest, NextResponse } from "next/server";
import { enqueueBatchProcess } from "@/lib/queue/qstash-client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "items array is required" },
        { status: 400 }
      );
    }

    // Validate items
    const validatedItems = items.map((item: {
      topic: string;
      category: string;
      subcategory: string;
      template?: string;
    }) => ({
      topic: item.topic,
      category: item.category,
      subcategory: item.subcategory,
    }));

    // Create batch job
    const batchId = `batch-${Date.now()}`;
    const result = await enqueueBatchProcess({
      batchId,
      items: validatedItems,
    });

    if (!result) {
      return NextResponse.json(
        { error: "Failed to create batch job" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        batchId,
        jobId: result.jobId,
        itemCount: items.length,
        estimatedCost: items.length * 0.025,
        estimatedTime: items.length * 3, // minutes
      },
    });
  } catch (error) {
    console.error("Batch creation error:", error);
    return NextResponse.json(
      { error: "Failed to create batch" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const batchId = searchParams.get("batchId");

    if (!batchId) {
      // Return all batch jobs
      // In production, fetch from database
      return NextResponse.json({
        success: true,
        data: {
          batches: [],
        },
      });
    }

    // Get specific batch status
    // In production, fetch from database
    return NextResponse.json({
      success: true,
      data: {
        batchId,
        status: "processing",
        totalItems: 0,
        completedItems: 0,
        failedItems: 0,
        items: [],
      },
    });
  } catch (error) {
    console.error("Batch status error:", error);
    return NextResponse.json(
      { error: "Failed to get batch status" },
      { status: 500 }
    );
  }
}
