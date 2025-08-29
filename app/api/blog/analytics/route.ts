import { NextResponse } from "next/server"
import { BlogService } from "@/lib/blog-service"

export async function GET() {
  try {
    const analytics = await BlogService.getBlogAnalytics()
    return NextResponse.json(analytics)
  } catch (error) {
    console.error("Failed to get blog analytics:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
