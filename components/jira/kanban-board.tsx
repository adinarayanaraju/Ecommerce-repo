"use client"

import { useState, useEffect } from "react"
import { DragDropContext, Droppable, Draggable, type DropResult } from "@hello-pangea/dnd"
import type { Issue, Board, BoardColumn, IssueStatus } from "@/lib/jira-types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Plus, MoreHorizontal } from "lucide-react"

interface KanbanBoardProps {
  projectId: string
}

export function KanbanBoard({ projectId }: KanbanBoardProps) {
  const [board, setBoard] = useState<Board | null>(null)
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadBoardData()
  }, [projectId])

  const loadBoardData = async () => {
    try {
      setLoading(true)
      const [boardRes, issuesRes] = await Promise.all([
        fetch(`/api/jira/boards/${projectId}`),
        fetch(`/api/jira/issues?projectId=${projectId}`),
      ])
      const boardData = await boardRes.json()
      const issuesData = await issuesRes.json()
      setBoard(boardData)
      setIssues(issuesData)
    } catch (error) {
      console.error("Failed to load board data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination || !board) return

    const { source, destination, draggableId } = result

    // If dropped in the same position, do nothing
    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return
    }

    // Find the issue being moved
    const issue = issues.find((i) => i.id === draggableId)
    if (!issue) return

    // Find the destination column and its status
    const destinationColumn = board.columns.find((col) => col.id === destination.droppableId)
    if (!destinationColumn) return

    // Get the new status (assuming first status in column)
    const newStatusId = destinationColumn.statusIds[0]
    const statusesRes = await fetch("/api/jira/issues/statuses")
    const statuses: IssueStatus[] = await statusesRes.json()
    const newStatus = statuses.find((s) => s.id === newStatusId)

    if (!newStatus) return

    // Update the issue status
    try {
      await fetch(`/api/jira/issues/${issue.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      // Update local state
      setIssues((prevIssues) => prevIssues.map((i) => (i.id === issue.id ? { ...i, status: newStatus } : i)))
    } catch (error) {
      console.error("Failed to update issue:", error)
    }
  }

  const getIssuesForColumn = (column: BoardColumn): Issue[] => {
    return issues.filter((issue) => column.statusIds.includes(issue.status.id))
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="flex gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex-1 space-y-4">
                <div className="h-8 bg-muted rounded"></div>
                <div className="space-y-3">
                  {[...Array(3)].map((_, j) => (
                    <div key={j} className="h-24 bg-muted rounded"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!board) {
    return <div className="p-6 text-center">Board not found</div>
  }

  return (
    <div className="p-6">
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto min-h-screen">
          {board.columns.map((column) => {
            const columnIssues = getIssuesForColumn(column)

            return (
              <div key={column.id} className="flex-shrink-0 w-80">
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                      {column.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{columnIssues.length}</Badge>
                      <Button variant="ghost" size="sm">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <Droppable droppableId={column.id}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`space-y-3 min-h-[200px] ${
                          snapshot.isDraggingOver ? "bg-primary/5 rounded-lg" : ""
                        }`}
                      >
                        {columnIssues.map((issue, index) => (
                          <Draggable key={issue.id} draggableId={issue.id} index={index}>
                            {(provided, snapshot) => (
                              <Card
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`cursor-pointer hover:shadow-md transition-shadow ${
                                  snapshot.isDragging ? "shadow-lg rotate-2" : ""
                                }`}
                              >
                                <CardHeader className="pb-2">
                                  <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg">{issue.type.iconUrl}</span>
                                      <span className="text-xs text-muted-foreground font-mono">{issue.key}</span>
                                    </div>
                                    <Button variant="ghost" size="sm">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </div>
                                  <CardTitle className="text-sm font-medium leading-tight">{issue.summary}</CardTitle>
                                </CardHeader>
                                <CardContent className="pt-0">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                      <span className="text-sm">{issue.priority.iconUrl}</span>
                                      {issue.storyPoints && (
                                        <Badge variant="outline" className="text-xs">
                                          {issue.storyPoints}
                                        </Badge>
                                      )}
                                    </div>
                                    {issue.assignee && (
                                      <Avatar className="h-6 w-6">
                                        <AvatarImage
                                          src={issue.assignee.avatar || "/placeholder.svg"}
                                          alt={issue.assignee.name}
                                        />
                                        <AvatarFallback className="text-xs">
                                          {issue.assignee.name.charAt(0)}
                                        </AvatarFallback>
                                      </Avatar>
                                    )}
                                  </div>
                                  {issue.labels.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-2">
                                      {issue.labels.slice(0, 2).map((label) => (
                                        <Badge key={label} variant="secondary" className="text-xs">
                                          {label}
                                        </Badge>
                                      ))}
                                      {issue.labels.length > 2 && (
                                        <Badge variant="secondary" className="text-xs">
                                          +{issue.labels.length - 2}
                                        </Badge>
                                      )}
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
              </div>
            )
          })}
        </div>
      </DragDropContext>
    </div>
  )
}
