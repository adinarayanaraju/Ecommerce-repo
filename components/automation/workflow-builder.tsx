"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { Workflow, WorkflowAction, WorkflowConnection } from "@/lib/automation-service"
import { Save, Play, Trash2 } from "lucide-react"

interface WorkflowBuilderProps {
  workflow?: Workflow
  onSave?: (workflow: Workflow) => void
  onCancel?: () => void
  className?: string
}

export function WorkflowBuilder({ workflow, onSave, onCancel, className }: WorkflowBuilderProps) {
  const [name, setName] = useState(workflow?.name || "")
  const [description, setDescription] = useState(workflow?.description || "")
  const [actions, setActions] = useState<WorkflowAction[]>(workflow?.actions || [])
  const [connections, setConnections] = useState<WorkflowConnection[]>(workflow?.connections || [])
  const [selectedAction, setSelectedAction] = useState<WorkflowAction | null>(null)

  const actionTypes = [
    { type: "email", name: "Send Email", icon: "📧", description: "Send an email notification" },
    { type: "notification", name: "Send Notification", icon: "🔔", description: "Send in-app notification" },
    { type: "api_call", name: "API Call", icon: "🌐", description: "Make HTTP request to external API" },
    { type: "database", name: "Database Action", icon: "🗄️", description: "Perform database operation" },
    { type: "delay", name: "Delay", icon: "⏰", description: "Wait for specified time" },
    { type: "condition", name: "Condition", icon: "🔀", description: "Branch based on conditions" },
  ]

  const addAction = useCallback(
    (type: string) => {
      const newAction: WorkflowAction = {
        id: `action-${Date.now()}`,
        type: type as any,
        name: actionTypes.find((t) => t.type === type)?.name || "New Action",
        description: actionTypes.find((t) => t.type === type)?.description || "",
        config: {},
        position: { x: 200 + actions.length * 200, y: 100 },
      }
      setActions([...actions, newAction])
    },
    [actions, actionTypes],
  )

  const removeAction = useCallback(
    (actionId: string) => {
      setActions(actions.filter((a) => a.id !== actionId))
      setConnections(connections.filter((c) => c.sourceId !== actionId && c.targetId !== actionId))
    },
    [actions, connections],
  )

  const updateAction = useCallback(
    (actionId: string, updates: Partial<WorkflowAction>) => {
      setActions(actions.map((a) => (a.id === actionId ? { ...a, ...updates } : a)))
    },
    [actions],
  )

  const handleSave = () => {
    if (!name.trim()) return

    const updatedWorkflow: Workflow = {
      id: workflow?.id || `workflow-${Date.now()}`,
      name,
      description,
      isActive: workflow?.isActive || false,
      trigger: workflow?.trigger || {
        id: "trigger-1",
        type: "manual",
        name: "Manual Trigger",
        description: "Manually triggered workflow",
        config: {},
      },
      actions,
      connections,
      createdAt: workflow?.createdAt || new Date(),
      updatedAt: new Date(),
      lastRun: workflow?.lastRun,
      runCount: workflow?.runCount || 0,
      successRate: workflow?.successRate || 0,
      category: workflow?.category || "General",
      tags: workflow?.tags || [],
    }

    onSave?.(updatedWorkflow)
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle>Workflow Builder</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Workflow Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter workflow name" />
            </div>
            <div>
              <label className="text-sm font-medium">Category</label>
              <Input placeholder="e.g., E-commerce, Support" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Description</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what this workflow does"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Action Palette */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Action Palette</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {actionTypes.map((actionType) => (
              <Button
                key={actionType.type}
                variant="outline"
                className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent"
                onClick={() => addAction(actionType.type)}
              >
                <span className="text-2xl">{actionType.icon}</span>
                <div className="text-center">
                  <div className="font-medium text-sm">{actionType.name}</div>
                  <div className="text-xs text-muted-foreground">{actionType.description}</div>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Workflow Canvas */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Workflow Canvas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="min-h-[400px] bg-muted/30 rounded-lg p-4 relative">
            {/* Trigger Node */}
            <div className="absolute top-4 left-4">
              <div className="bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-md">
                <div className="font-medium">🚀 Trigger</div>
                <div className="text-xs opacity-90">Manual Start</div>
              </div>
            </div>

            {/* Action Nodes */}
            {actions.map((action, index) => (
              <div
                key={action.id}
                className="absolute bg-card border rounded-lg shadow-md p-3 min-w-[160px] cursor-pointer hover:shadow-lg transition-shadow"
                style={{
                  left: action.position.x,
                  top: action.position.y,
                }}
                onClick={() => setSelectedAction(action)}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg">{actionTypes.find((t) => t.type === action.type)?.icon}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      removeAction(action.id)
                    }}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
                <div className="font-medium text-sm">{action.name}</div>
                <div className="text-xs text-muted-foreground">{action.type}</div>
              </div>
            ))}

            {/* Empty State */}
            {actions.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <div className="text-4xl mb-2">🎯</div>
                  <div className="font-medium">Start Building Your Workflow</div>
                  <div className="text-sm">Add actions from the palette above</div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Action Configuration */}
      {selectedAction && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Configure Action: {selectedAction.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Action Name</label>
              <Input
                value={selectedAction.name}
                onChange={(e) => updateAction(selectedAction.id, { name: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <Textarea
                value={selectedAction.description}
                onChange={(e) => updateAction(selectedAction.id, { description: e.target.value })}
                rows={2}
              />
            </div>
            {/* Action-specific configuration would go here */}
            <div className="p-4 bg-muted/30 rounded-lg">
              <div className="text-sm font-medium mb-2">Configuration</div>
              <div className="text-xs text-muted-foreground">
                Action-specific settings will appear here based on the selected action type.
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="outline">
          <Play className="h-4 w-4 mr-2" />
          Test Run
        </Button>
        <Button onClick={handleSave} disabled={!name.trim()}>
          <Save className="h-4 w-4 mr-2" />
          Save Workflow
        </Button>
      </div>
    </div>
  )
}
