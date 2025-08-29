import { NextResponse } from "next/server"
import { JiraService } from "@/lib/jira-service"

export async function GET() {
  try {
    const statuses = await JiraService.getIssueStatuses()
    return NextResponse.json(statuses)
  } catch (error) {
    console.error("Failed to get jira issue statuses:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
