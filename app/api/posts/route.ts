import { getDbQueries, getOrmType } from "@/lib";
import { NextResponse } from "next/server";

// GET /api/posts - Get all posts
export async function GET() {
  try {
    const queries = await getDbQueries();
    const posts = await queries.getAllPosts();

    return NextResponse.json({
      success: true,
      orm: getOrmType(),
      data: posts,
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch posts",
        message: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}

// POST /api/posts - Create a new post
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body.title || !body.authorId) {
      return NextResponse.json(
        {
          success: false,
          error: "Title and authorId are required"
        },
        { status: 400 }
      );
    }

    const queries = await getDbQueries();
    const post = await queries.createPost({
      title: body.title,
      content: body.content,
      authorId: body.authorId,
    });

    return NextResponse.json({
      success: true,
      orm: getOrmType(),
      data: post,
    }, { status: 201 });
  } catch (error) {
    console.error("Error creating post:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create post",
        message: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}
