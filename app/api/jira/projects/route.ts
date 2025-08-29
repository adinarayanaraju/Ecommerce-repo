import { NextResponse } from "next/server"
import { JiraService } from "@/lib/jira-service"

export async function GET() {
  try {
    const projects = await JiraService.getAllProjects()
    return NextResponse.json(projects)
  } catch (error) {
    console.error("Failed to get jira projects:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
