import { NextRequest, NextResponse } from "next/server";
import { searchImages, searchImagesWithFallback, getImagesForSection } from "@/lib/images/image-search";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, query, fallbackKeywords, orientation, count, sections } = body;

    switch (action) {
      case "search": {
        if (!query) {
          return NextResponse.json(
            { error: "query is required for search action" },
            { status: 400 }
          );
        }

        const results = await searchImages({
          query,
          count: count || 10,
          orientation: orientation || "landscape",
        });

        return NextResponse.json({
          success: true,
          data: { images: results },
        });
      }

      case "searchWithFallback": {
        if (!query) {
          return NextResponse.json(
            { error: "query is required" },
            { status: 400 }
          );
        }

        const results = await searchImagesWithFallback(
          query,
          fallbackKeywords || [],
          { count: count || 5, orientation }
        );

        return NextResponse.json({
          success: true,
          data: { images: results },
        });
      }

      case "forSections": {
        if (!sections || !Array.isArray(sections)) {
          return NextResponse.json(
            { error: "sections array is required" },
            { status: 400 }
          );
        }

        const sectionImages = await Promise.all(
          sections.map(async (section: { imagePrompt: string; duration: number }) => {
            const images = await getImagesForSection(
              section.imagePrompt,
              section.duration,
              3
            );
            return { sectionPrompt: section.imagePrompt, images };
          })
        );

        return NextResponse.json({
          success: true,
          data: { sectionImages },
        });
      }

      default:
        // Default to basic search
        if (!query) {
          return NextResponse.json(
            { error: "query is required" },
            { status: 400 }
          );
        }

        const defaultResults = await searchImages({
          query,
          count: count || 10,
          orientation: orientation || "landscape",
        });

        return NextResponse.json({
          success: true,
          data: { images: defaultResults },
        });
    }
  } catch (error) {
    console.error("Image search error:", error);
    return NextResponse.json(
      { error: "Failed to search images" },
      { status: 500 }
    );
  }
}
