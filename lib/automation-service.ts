export interface WorkflowTrigger {
  id: string
  type: "event" | "schedule" | "webhook" | "manual"
  name: string
  description: string
  config: Record<string, any>
  conditions?: WorkflowCondition[]
}

export interface WorkflowCondition {
  id: string
  field: string
  operator: "equals" | "not_equals" | "contains" | "greater_than" | "less_than" | "exists"
  value: any
  logicalOperator?: "AND" | "OR"
}

export interface WorkflowAction {
  id: string
  type: "email" | "notification" | "api_call" | "database" | "delay" | "condition"
  name: string
  description: string
  config: Record<string, any>
  position: { x: number; y: number }
}

export interface WorkflowConnection {
  id: string
  sourceId: string
  targetId: string
  sourceHandle?: string
  targetHandle?: string
  label?: string
}

export interface Workflow {
  id: string
  name: string
  description: string
  isActive: boolean
  trigger: WorkflowTrigger
  actions: WorkflowAction[]
  connections: WorkflowConnection[]
  createdAt: Date
  updatedAt: Date
  lastRun?: Date
  runCount: number
  successRate: number
  category: string
  tags: string[]
}

export interface WorkflowExecution {
  id: string
  workflowId: string
  status: "running" | "completed" | "failed" | "cancelled"
  startedAt: Date
  completedAt?: Date
  duration?: number
  logs: WorkflowLog[]
  triggerData: Record<string, any>
  error?: string
}

export interface WorkflowLog {
  id: string
  timestamp: Date
  level: "info" | "warning" | "error"
  message: string
  actionId?: string
  data?: Record<string, any>
}

export interface WorkflowTemplate {
  id: string
  name: string
  description: string
  category: string
  trigger: WorkflowTrigger
  actions: WorkflowAction[]
  connections: WorkflowConnection[]
  tags: string[]
  usageCount: number
}

class AutomationService {
  // Workflow Management
  async getWorkflows(): Promise<Workflow[]> {
    // Mock data - replace with actual API calls
    return [
      {
        id: "workflow-1",
        name: "New Order Processing",
        description: "Automatically process new orders and send confirmation emails",
        isActive: true,
        trigger: {
          id: "trigger-1",
          type: "event",
          name: "Order Created",
          description: "Triggered when a new order is placed",
          config: { event: "order.created" },
        },
        actions: [
          {
            id: "action-1",
            type: "email",
            name: "Send Confirmation Email",
            description: "Send order confirmation to customer",
            config: {
              template: "order_confirmation",
              recipient: "customer.email",
            },
            position: { x: 200, y: 100 },
          },
          {
            id: "action-2",
            type: "notification",
            name: "Notify Admin",
            description: "Send notification to admin",
            config: {
              message: "New order received: {{order.id}}",
              channel: "admin",
            },
            position: { x: 400, y: 100 },
          },
        ],
        connections: [
          {
            id: "conn-1",
            sourceId: "trigger-1",
            targetId: "action-1",
          },
          {
            id: "conn-2",
            sourceId: "action-1",
            targetId: "action-2",
          },
        ],
        createdAt: new Date("2024-01-15"),
        updatedAt: new Date("2024-01-20"),
        lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000),
        runCount: 156,
        successRate: 98.7,
        category: "E-commerce",
        tags: ["orders", "email", "notifications"],
      },
      {
        id: "workflow-2",
        name: "Customer Onboarding",
        description: "Welcome new customers with a series of onboarding emails",
        isActive: true,
        trigger: {
          id: "trigger-2",
          type: "event",
          name: "User Registered",
          description: "Triggered when a new user registers",
          config: { event: "user.registered" },
        },
        actions: [
          {
            id: "action-3",
            type: "delay",
            name: "Wait 1 Hour",
            description: "Wait before sending welcome email",
            config: { duration: 3600 },
            position: { x: 200, y: 100 },
          },
          {
            id: "action-4",
            type: "email",
            name: "Welcome Email",
            description: "Send welcome email to new user",
            config: {
              template: "welcome",
              recipient: "user.email",
            },
            position: { x: 400, y: 100 },
          },
        ],
        connections: [
          {
            id: "conn-3",
            sourceId: "trigger-2",
            targetId: "action-3",
          },
          {
            id: "conn-4",
            sourceId: "action-3",
            targetId: "action-4",
          },
        ],
        createdAt: new Date("2024-01-10"),
        updatedAt: new Date("2024-01-18"),
        lastRun: new Date(Date.now() - 5 * 60 * 60 * 1000),
        runCount: 89,
        successRate: 95.5,
        category: "Customer Management",
        tags: ["onboarding", "email", "welcome"],
      },
    ]
  }

  async createWorkflow(
    workflow: Omit<Workflow, "id" | "createdAt" | "updatedAt" | "runCount" | "successRate">,
  ): Promise<Workflow> {
    const newWorkflow: Workflow = {
      ...workflow,
      id: `workflow-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      runCount: 0,
      successRate: 0,
    }
    return newWorkflow
  }

  async updateWorkflow(id: string, updates: Partial<Workflow>): Promise<Workflow> {
    // Implementation for updating workflow
    const workflows = await this.getWorkflows()
    const workflow = workflows.find((w) => w.id === id)
    if (!workflow) throw new Error("Workflow not found")

    return { ...workflow, ...updates, updatedAt: new Date() }
  }

  async deleteWorkflow(id: string): Promise<void> {
    // Implementation for deleting workflow
  }

  // Workflow Execution
  async executeWorkflow(workflowId: string, triggerData: Record<string, any>): Promise<WorkflowExecution> {
    const execution: WorkflowExecution = {
      id: `exec-${Date.now()}`,
      workflowId,
      status: "running",
      startedAt: new Date(),
      logs: [
        {
          id: `log-${Date.now()}`,
          timestamp: new Date(),
          level: "info",
          message: "Workflow execution started",
        },
      ],
      triggerData,
    }
    return execution
  }

  async getWorkflowExecutions(workflowId: string): Promise<WorkflowExecution[]> {
    // Mock data
    return [
      {
        id: "exec-1",
        workflowId,
        status: "completed",
        startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 30000),
        duration: 30000,
        logs: [
          {
            id: "log-1",
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
            level: "info",
            message: "Workflow execution started",
          },
          {
            id: "log-2",
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 15000),
            level: "info",
            message: "Email sent successfully",
            actionId: "action-1",
          },
          {
            id: "log-3",
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 30000),
            level: "info",
            message: "Workflow execution completed",
          },
        ],
        triggerData: { orderId: "order-123", customerEmail: "customer@example.com" },
      },
    ]
  }

  // Workflow Templates
  async getWorkflowTemplates(): Promise<WorkflowTemplate[]> {
    return [
      {
        id: "template-1",
        name: "Order Processing",
        description: "Complete order processing workflow with email notifications",
        category: "E-commerce",
        trigger: {
          id: "trigger-template-1",
          type: "event",
          name: "Order Created",
          description: "Triggered when a new order is placed",
          config: { event: "order.created" },
        },
        actions: [
          {
            id: "action-template-1",
            type: "email",
            name: "Send Confirmation",
            description: "Send order confirmation email",
            config: { template: "order_confirmation" },
            position: { x: 200, y: 100 },
          },
        ],
        connections: [
          {
            id: "conn-template-1",
            sourceId: "trigger-template-1",
            targetId: "action-template-1",
          },
        ],
        tags: ["ecommerce", "orders", "email"],
        usageCount: 45,
      },
      {
        id: "template-2",
        name: "Customer Support",
        description: "Automated customer support ticket routing and responses",
        category: "Support",
        trigger: {
          id: "trigger-template-2",
          type: "event",
          name: "Support Ticket Created",
          description: "Triggered when a support ticket is created",
          config: { event: "ticket.created" },
        },
        actions: [
          {
            id: "action-template-2",
            type: "notification",
            name: "Notify Support Team",
            description: "Send notification to support team",
            config: { channel: "support" },
            position: { x: 200, y: 100 },
          },
        ],
        connections: [
          {
            id: "conn-template-2",
            sourceId: "trigger-template-2",
            targetId: "action-template-2",
          },
        ],
        tags: ["support", "tickets", "notifications"],
        usageCount: 23,
      },
    ]
  }

  // Analytics
  async getWorkflowAnalytics(workflowId?: string): Promise<{
    totalExecutions: number
    successRate: number
    averageDuration: number
    executionsByDay: { date: string; count: number }[]
    errorsByType: { type: string; count: number }[]
  }> {
    return {
      totalExecutions: 1250,
      successRate: 97.2,
      averageDuration: 45000, // 45 seconds
      executionsByDay: [
        { date: "2024-01-15", count: 45 },
        { date: "2024-01-16", count: 52 },
        { date: "2024-01-17", count: 38 },
        { date: "2024-01-18", count: 61 },
        { date: "2024-01-19", count: 47 },
        { date: "2024-01-20", count: 55 },
        { date: "2024-01-21", count: 42 },
      ],
      errorsByType: [
        { type: "Network Error", count: 12 },
        { type: "Timeout", count: 8 },
        { type: "Invalid Data", count: 5 },
        { type: "Permission Denied", count: 3 },
      ],
    }
  }
}

export const automationService = new AutomationService()
