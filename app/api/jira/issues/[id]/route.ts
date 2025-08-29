import { NextResponse } from "next/server"
import { JiraService } from "@/lib/jira-service"

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const updates = await request.json()
    const updatedIssue = await JiraService.updateIssue(params.id, updates)
    if (!updatedIssue) {
      return new NextResponse("Issue not found", { status: 404 })
    }
    return NextResponse.json(updatedIssue)
  } catch (error) {
    console.error("Failed to update jira issue:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
