import { NextResponse } from "next/server"
import { BlogService } from "@/lib/blog-service"

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const post = await BlogService.getPostBySlug(params.slug)
    if (!post) {
      return new NextResponse("Post not found", { status: 404 })
    }
    return NextResponse.json(post)
  } catch (error) {
    console.error("Failed to get blog post by slug:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
