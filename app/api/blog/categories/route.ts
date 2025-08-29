import { NextResponse } from "next/server"
import { BlogService } from "@/lib/blog-service"

export async function GET() {
  try {
    const categories = await BlogService.getAllCategories()
    return NextResponse.json(categories)
  } catch (error) {
    console.error("Failed to get blog categories:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
