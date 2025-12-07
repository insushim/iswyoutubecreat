import { NextRequest, NextResponse } from "next/server";
import {
  verifySignature,
  QueueJob,
  BatchProcessData,
  enqueueScriptGeneration,
} from "@/lib/queue/qstash-client";

export async function POST(request: NextRequest) {
  try {
    // Verify QStash signature in production
    const signature = request.headers.get("upstash-signature") || "";
    const body = await request.text();

    if (process.env.NODE_ENV === "production" && !verifySignature(signature, body)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const job: QueueJob<BatchProcessData> = JSON.parse(body);
    const { batchId, items } = job.data;

    console.log(`Processing batch job: ${job.id} with ${items.length} items`);

    // Create video generation jobs for each item
    const results = await Promise.all(
      items.map(async (item, index) => {
        const videoId = `${batchId}-${index}-${Date.now()}`;

        // Add delay between jobs to avoid rate limiting
        const delay = index * 5; // 5 seconds between each job

        const result = await enqueueScriptGeneration(
          {
            videoId,
            topic: item.topic,
            category: item.category,
            subcategory: item.subcategory,
            template: "educational",
            platform: "youtube",
          },
          { delay }
        );

        return {
          videoId,
          topic: item.topic,
          jobId: result?.jobId || null,
          status: result ? "queued" : "failed",
        };
      })
    );

    const successCount = results.filter((r) => r.status === "queued").length;
    const failedCount = results.filter((r) => r.status === "failed").length;

    // In production, update batch job status in database
    // await prisma.batchJob.update({
    //   where: { id: batchId },
    //   data: {
    //     status: failedCount === 0 ? 'processing' : 'partial',
    //     totalItems: items.length,
    //     processedItems: successCount,
    //   },
    // });

    console.log(`Batch job ${job.id} completed: ${successCount} queued, ${failedCount} failed`);

    return NextResponse.json({
      success: true,
      data: {
        jobId: job.id,
        batchId,
        totalItems: items.length,
        queued: successCount,
        failed: failedCount,
        items: results,
      },
    });
  } catch (error) {
    console.error("Batch process job error:", error);
    return NextResponse.json(
      { error: "Batch process failed" },
      { status: 500 }
    );
  }
}
