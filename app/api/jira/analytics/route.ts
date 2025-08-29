import { NextResponse } from "next/server"
import { JiraService } from "@/lib/jira-service"

export async function GET() {
  try {
    const analytics = await JiraService.getJiraAnalytics()
    return NextResponse.json(analytics)
  } catch (error) {
    console.error("Failed to get jira analytics:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
