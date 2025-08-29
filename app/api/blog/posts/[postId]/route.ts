import { NextResponse } from "next/server"
import { BlogService } from "@/lib/blog-service"

export async function DELETE(
  request: Request,
  { params }: { params: { postId: string } }
) {
  try {
    const success = await BlogService.deletePost(params.postId)
    if (!success) {
      return new NextResponse("Post not found", { status: 404 })
    }
    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error("Failed to delete blog post:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
