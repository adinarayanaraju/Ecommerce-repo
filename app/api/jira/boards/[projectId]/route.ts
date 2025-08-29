import { NextResponse } from "next/server"
import { JiraService } from "@/lib/jira-service"

export async function GET(
  request: Request,
  { params }: { params: { projectId: string } }
) {
  try {
    const board = await JiraService.getBoardByProject(params.projectId)
    if (!board) {
      return new NextResponse("Board not found", { status: 404 })
    }
    return NextResponse.json(board)
  } catch (error) {
    console.error("Failed to get jira board by project id:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
