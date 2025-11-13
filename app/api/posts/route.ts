import { NextResponse } from "next/server";

// GET /api/posts - Get all posts
export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: {},
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch posts",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
