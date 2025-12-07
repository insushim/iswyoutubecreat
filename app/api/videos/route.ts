import { NextRequest, NextResponse } from "next/server";

// Mock database - replace with actual database calls
const mockVideos = [
  {
    id: "1",
    title: "성공하는 사람들의 5가지 습관",
    status: "ready",
    category: "자기계발",
    duration: 312,
    createdAt: "2024-01-15T09:00:00Z",
  },
  {
    id: "2",
    title: "시간 관리의 비밀",
    status: "generating",
    category: "생산성",
    duration: 0,
    createdAt: "2024-01-14T10:30:00Z",
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const category = searchParams.get("category");
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");

    let filteredVideos = [...mockVideos];

    if (status && status !== "all") {
      filteredVideos = filteredVideos.filter((v) => v.status === status);
    }

    if (category && category !== "all") {
      filteredVideos = filteredVideos.filter((v) => v.category === category);
    }

    const total = filteredVideos.length;
    const videos = filteredVideos.slice(offset, offset + limit);

    return NextResponse.json({
      success: true,
      data: {
        videos,
        pagination: {
          total,
          limit,
          offset,
          hasMore: offset + limit < total,
        },
      },
    });
  } catch (error) {
    console.error("Get videos error:", error);
    return NextResponse.json(
      { error: "Failed to fetch videos" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      title,
      description,
      category,
      subcategory,
      template,
      script,
      voiceId,
      platforms,
    } = body;

    if (!title || !script || !voiceId) {
      return NextResponse.json(
        { error: "title, script, and voiceId are required" },
        { status: 400 }
      );
    }

    // Create video record
    const newVideo = {
      id: `video-${Date.now()}`,
      title,
      description,
      category,
      subcategory,
      template,
      script,
      scriptHash: `hash-${Date.now()}`, // Generate proper hash
      voiceId,
      platforms: platforms || ["youtube"],
      status: "draft",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // In production, save to database
    // await prisma.video.create({ data: newVideo });

    return NextResponse.json({
      success: true,
      data: newVideo,
    });
  } catch (error) {
    console.error("Create video error:", error);
    return NextResponse.json(
      { error: "Failed to create video" },
      { status: 500 }
    );
  }
}
