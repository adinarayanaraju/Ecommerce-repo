export interface Project {
  id: string
  name: string
  key: string
  description: string
  type: "software" | "business" | "service_desk"
  lead: User
  members: User[]
  createdAt: Date
  updatedAt: Date
  status: "active" | "archived"
  avatar: string
}

export interface Sprint {
  id: string
  name: string
  projectId: string
  goal: string
  startDate: Date
  endDate: Date
  status: "planning" | "active" | "completed"
  issues: Issue[]
  createdAt: Date
}

export interface Issue {
  id: string
  key: string
  summary: string
  description: string
  type: IssueType
  status: IssueStatus
  priority: IssuePriority
  assignee?: User
  reporter: User
  projectId: string
  sprintId?: string
  labels: string[]
  components: string[]
  storyPoints?: number
  timeTracking: {
    originalEstimate?: number
    remainingEstimate?: number
    timeSpent?: number
  }
  createdAt: Date
  updatedAt: Date
  dueDate?: Date
  comments: Comment[]
  attachments: Attachment[]
  subtasks: Issue[]
  parentId?: string
}

export interface IssueType {
  id: string
  name: string
  description: string
  iconUrl: string
  color: string
  isSubtask: boolean
}

export interface IssueStatus {
  id: string
  name: string
  description: string
  category: "to_do" | "in_progress" | "done"
  color: string
}

export interface IssuePriority {
  id: string
  name: string
  description: string
  iconUrl: string
  color: string
  level: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: "admin" | "project_manager" | "developer" | "tester" | "viewer"
  isActive: boolean
}

export interface Comment {
  id: string
  issueId: string
  author: User
  content: string
  createdAt: Date
  updatedAt: Date
}

export interface Attachment {
  id: string
  issueId: string
  filename: string
  url: string
  size: number
  mimeType: string
  uploadedBy: User
  uploadedAt: Date
}

export interface Board {
  id: string
  name: string
  type: "scrum" | "kanban"
  projectId: string
  columns: BoardColumn[]
  filter: string
  createdAt: Date
}

export interface BoardColumn {
  id: string
  name: string
  statusIds: string[]
  maxIssues?: number
  wipLimit?: number
}

export interface JiraAnalytics {
  totalProjects: number
  totalIssues: number
  activeIssues: number
  completedIssues: number
  averageResolutionTime: number
  issuesByType: { type: string; count: number }[]
  issuesByStatus: { status: string; count: number }[]
  issuesByPriority: { priority: string; count: number }[]
  sprintVelocity: { sprint: string; completed: number; committed: number }[]
  teamPerformance: { user: string; completed: number; inProgress: number }[]
}
