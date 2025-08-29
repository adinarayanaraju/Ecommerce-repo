import { NextResponse, NextRequest } from "next/server"
import { BlogService } from "@/lib/blog-service"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get("limit")
    const category = searchParams.get("category")
    const posts = await BlogService.getAllPosts({
      limit: limit ? parseInt(limit) : undefined,
      category: category || undefined,
    })
    return NextResponse.json(posts)
  } catch (error) {
    console.error("Failed to get blog posts:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
