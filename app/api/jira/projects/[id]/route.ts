import { NextResponse } from "next/server"
import { JiraService } from "@/lib/jira-service"

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const project = await JiraService.getProjectById(params.id)
    if (!project) {
      return new NextResponse("Project not found", { status: 404 })
    }
    return NextResponse.json(project)
  } catch (error) {
    console.error("Failed to get jira project by id:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
