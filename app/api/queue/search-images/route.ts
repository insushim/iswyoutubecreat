import { NextRequest, NextResponse } from "next/server";
import { verifySignature, QueueJob, ImageSearchData } from "@/lib/queue/qstash-client";
import { getImagesForSection } from "@/lib/images/image-search";
import { cacheImageSearch } from "@/lib/cache/redis-client";

export async function POST(request: NextRequest) {
  try {
    // Verify QStash signature in production
    const signature = request.headers.get("upstash-signature") || "";
    const body = await request.text();

    if (process.env.NODE_ENV === "production" && !verifySignature(signature, body)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const job: QueueJob<ImageSearchData> = JSON.parse(body);
    const { videoId, sections } = job.data;

    console.log(`Processing image search job: ${job.id}`);

    // Search images for each section
    const sectionImages = await Promise.all(
      sections.map(async (section) => {
        const images = await getImagesForSection(
          section.imagePrompt,
          section.duration,
          3 // Get 3 images per section
        );

        // Cache the search results
        await cacheImageSearch(
          section.imagePrompt,
          images.map((img) => ({
            url: img.url,
            alt: img.description || section.imagePrompt,
            source: img.source,
          }))
        );

        return {
          text: section.text,
          imagePrompt: section.imagePrompt,
          duration: section.duration,
          images,
        };
      })
    );

    // In production, update database and trigger next job
    // await prisma.video.update({ where: { id: videoId }, data: { images: sectionImages, status: 'images_ready' } });
    // await enqueueVideoRender({ videoId, composition: 'main', resolution: '1080p', fps: 30 });

    console.log(`Image search completed for job: ${job.id}`);

    return NextResponse.json({
      success: true,
      data: {
        jobId: job.id,
        videoId,
        sectionsCount: sections.length,
        totalImages: sectionImages.reduce((sum, s) => sum + s.images.length, 0),
      },
    });
  } catch (error) {
    console.error("Image search job error:", error);
    return NextResponse.json(
      { error: "Image search failed" },
      { status: 500 }
    );
  }
}
