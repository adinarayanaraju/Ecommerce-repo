import { NextResponse, NextRequest } from "next/server"
import { JiraService } from "@/lib/jira-service"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get("projectId")
    if (!projectId) {
      return new NextResponse("Query parameter 'projectId' is required", { status: 400 })
    }
    const issues = await JiraService.getIssuesByProject(projectId)
    return NextResponse.json(issues)
  } catch (error) {
    console.error("Failed to get jira issues by project:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
