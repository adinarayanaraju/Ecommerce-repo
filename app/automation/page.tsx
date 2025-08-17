"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { WorkflowCard } from "@/components/automation/workflow-card"
import { WorkflowBuilder } from "@/components/automation/workflow-builder"
import { automationService, type Workflow, type WorkflowTemplate } from "@/lib/automation-service"
import { Plus, Search, Filter, Zap, Activity, Clock, CheckCircle } from "lucide-react"

export default function AutomationPage() {
  const [workflows, setWorkflows] = useState<Workflow[]>([])
  const [templates, setTemplates] = useState<WorkflowTemplate[]>([])
  const [analytics, setAnalytics] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showBuilder, setShowBuilder] = useState(false)
  const [editingWorkflow, setEditingWorkflow] = useState<Workflow | null>(null)

  useEffect(() => {
    loadAutomationData()
  }, [])

  const loadAutomationData = async () => {
    setIsLoading(true)
    try {
      const [workflowsData, templatesData, analyticsData] = await Promise.all([
        automationService.getWorkflows(),
        automationService.getWorkflowTemplates(),
        automationService.getWorkflowAnalytics(),
      ])

      setWorkflows(workflowsData)
      setTemplates(templatesData)
      setAnalytics(analyticsData)
    } catch (error) {
      console.error("Failed to load automation data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleWorkflow = async (id: string, isActive: boolean) => {
    try {
      await automationService.updateWorkflow(id, { isActive })
      setWorkflows(workflows.map((w) => (w.id === id ? { ...w, isActive } : w)))
    } catch (error) {
      console.error("Failed to toggle workflow:", error)
    }
  }

  const handleEditWorkflow = (id: string) => {
    const workflow = workflows.find((w) => w.id === id)
    if (workflow) {
      setEditingWorkflow(workflow)
      setShowBuilder(true)
    }
  }

  const handleRunWorkflow = async (id: string) => {
    try {
      await automationService.executeWorkflow(id, {})
      // Show success message or update UI
    } catch (error) {
      console.error("Failed to run workflow:", error)
    }
  }

  const handleSaveWorkflow = async (workflow: Workflow) => {
    try {
      if (editingWorkflow) {
        await automationService.updateWorkflow(workflow.id, workflow)
        setWorkflows(workflows.map((w) => (w.id === workflow.id ? workflow : w)))
      } else {
        const newWorkflow = await automationService.createWorkflow(workflow)
        setWorkflows([newWorkflow, ...workflows])
      }
      setShowBuilder(false)
      setEditingWorkflow(null)
    } catch (error) {
      console.error("Failed to save workflow:", error)
    }
  }

  if (isLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  if (showBuilder) {
    return (
      <div className="container mx-auto p-6">
        <WorkflowBuilder
          workflow={editingWorkflow || undefined}
          onSave={handleSaveWorkflow}
          onCancel={() => {
            setShowBuilder(false)
            setEditingWorkflow(null)
          }}
        />
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Automation Workflows</h1>
          <p className="text-muted-foreground">Automate your business processes and save time</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button onClick={() => setShowBuilder(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Workflow
          </Button>
        </div>
      </div>

      {/* Analytics Overview */}
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Total Executions</h3>
                <p className="text-2xl font-bold">{analytics.totalExecutions.toLocaleString()}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">Success Rate</h3>
                <p className="text-2xl font-bold text-green-600">{analytics.successRate}%</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold">Avg Duration</h3>
                <p className="text-2xl font-bold">{Math.round(analytics.averageDuration / 1000)}s</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Activity className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold">Active Workflows</h3>
                <p className="text-2xl font-bold">{workflows.filter((w) => w.isActive).length}</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Workflow Templates */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Quick Start Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((template) => (
            <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">{template.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{template.description}</p>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary">{template.category}</Badge>
                  <span className="text-sm text-muted-foreground">{template.usageCount} uses</span>
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {template.tags.slice(0, 3).map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button size="sm" className="w-full">
                  Use Template
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Active Workflows */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Your Workflows</h2>
        {workflows.length === 0 ? (
          <Card className="p-8 text-center">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-lg font-semibold mb-2">No workflows yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first automation workflow to streamline your business processes
            </p>
            <Button onClick={() => setShowBuilder(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Workflow
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {workflows.map((workflow) => (
              <WorkflowCard
                key={workflow.id}
                workflow={workflow}
                onToggle={handleToggleWorkflow}
                onEdit={handleEditWorkflow}
                onRun={handleRunWorkflow}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
