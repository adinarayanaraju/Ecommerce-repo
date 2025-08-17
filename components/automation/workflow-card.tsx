"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import type { Workflow } from "@/lib/automation-service"
import { Play, Pause, Edit, MoreHorizontal, Activity, Clock } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface WorkflowCardProps {
  workflow: Workflow
  onToggle?: (id: string, isActive: boolean) => void
  onEdit?: (id: string) => void
  onRun?: (id: string) => void
  className?: string
}

export function WorkflowCard({ workflow, onToggle, onEdit, onRun, className }: WorkflowCardProps) {
  const getStatusColor = (isActive: boolean) => {
    return isActive ? "text-green-600 bg-green-50" : "text-gray-600 bg-gray-50"
  }

  const getSuccessRateColor = (rate: number) => {
    if (rate >= 95) return "text-green-600"
    if (rate >= 85) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{workflow.name}</CardTitle>
            <p className="text-sm text-muted-foreground line-clamp-2">{workflow.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <Switch checked={workflow.isActive} onCheckedChange={(checked) => onToggle?.(workflow.id, checked)} />
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Status and Category */}
        <div className="flex items-center justify-between">
          <Badge variant="outline" className={getStatusColor(workflow.isActive)}>
            {workflow.isActive ? (
              <>
                <Activity className="h-3 w-3 mr-1" />
                Active
              </>
            ) : (
              <>
                <Pause className="h-3 w-3 mr-1" />
                Inactive
              </>
            )}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            {workflow.category}
          </Badge>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold">{workflow.runCount}</div>
            <div className="text-xs text-muted-foreground">Runs</div>
          </div>
          <div>
            <div className={`text-lg font-bold ${getSuccessRateColor(workflow.successRate)}`}>
              {workflow.successRate}%
            </div>
            <div className="text-xs text-muted-foreground">Success</div>
          </div>
          <div>
            <div className="text-lg font-bold">{workflow.actions.length}</div>
            <div className="text-xs text-muted-foreground">Actions</div>
          </div>
        </div>

        {/* Last Run */}
        {workflow.lastRun && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            Last run {formatDistanceToNow(workflow.lastRun, { addSuffix: true })}
          </div>
        )}

        {/* Tags */}
        {workflow.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {workflow.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {workflow.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{workflow.tags.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-2 border-t">
          <Button size="sm" onClick={() => onRun?.(workflow.id)} disabled={!workflow.isActive}>
            <Play className="h-4 w-4 mr-1" />
            Run
          </Button>
          <Button variant="outline" size="sm" onClick={() => onEdit?.(workflow.id)}>
            <Edit className="h-4 w-4 mr-1" />
            Edit
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
