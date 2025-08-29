import { NextResponse, NextRequest } from "next/server"
import { BlogService } from "@/lib/blog-service"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    if (!query) {
      return new NextResponse("Query parameter 'q' is required", { status: 400 })
    }
    const posts = await BlogService.searchPosts(query)
    return NextResponse.json(posts)
  } catch (error) {
    console.error("Failed to search blog posts:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
