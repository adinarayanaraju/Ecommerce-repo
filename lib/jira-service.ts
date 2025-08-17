import type {
  Project,
  Sprint,
  Issue,
  IssueType,
  IssueStatus,
  IssuePriority,
  User,
  Board,
  JiraAnalytics,
} from "./jira-types"

// Mock data
const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    avatar: "/professional-man.png",
    role: "project_manager",
    isActive: true,
  },
  {
    id: "2",
    name: "Sarah Wilson",
    email: "sarah@example.com",
    avatar: "/professional-woman-diverse.png",
    role: "developer",
    isActive: true,
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com",
    avatar: "/placeholder.svg",
    role: "developer",
    isActive: true,
  },
]

const mockIssueTypes: IssueType[] = [
  {
    id: "1",
    name: "Story",
    description: "User story",
    iconUrl: "📖",
    color: "bg-green-500",
    isSubtask: false,
  },
  {
    id: "2",
    name: "Bug",
    description: "Bug report",
    iconUrl: "🐛",
    color: "bg-red-500",
    isSubtask: false,
  },
  {
    id: "3",
    name: "Task",
    description: "General task",
    iconUrl: "✅",
    color: "bg-blue-500",
    isSubtask: false,
  },
  {
    id: "4",
    name: "Epic",
    description: "Large feature",
    iconUrl: "🚀",
    color: "bg-purple-500",
    isSubtask: false,
  },
]

const mockIssueStatuses: IssueStatus[] = [
  {
    id: "1",
    name: "To Do",
    description: "Work not yet started",
    category: "to_do",
    color: "bg-gray-500",
  },
  {
    id: "2",
    name: "In Progress",
    description: "Work in progress",
    category: "in_progress",
    color: "bg-blue-500",
  },
  {
    id: "3",
    name: "In Review",
    description: "Work under review",
    category: "in_progress",
    color: "bg-yellow-500",
  },
  {
    id: "4",
    name: "Done",
    description: "Work completed",
    category: "done",
    color: "bg-green-500",
  },
]

const mockIssuePriorities: IssuePriority[] = [
  {
    id: "1",
    name: "Highest",
    description: "Highest priority",
    iconUrl: "🔴",
    color: "text-red-600",
    level: 1,
  },
  {
    id: "2",
    name: "High",
    description: "High priority",
    iconUrl: "🟠",
    color: "text-orange-500",
    level: 2,
  },
  {
    id: "3",
    name: "Medium",
    description: "Medium priority",
    iconUrl: "🟡",
    color: "text-yellow-500",
    level: 3,
  },
  {
    id: "4",
    name: "Low",
    description: "Low priority",
    iconUrl: "🟢",
    color: "text-green-500",
    level: 4,
  },
]

const mockProjects: Project[] = [
  {
    id: "1",
    name: "E-commerce Platform",
    key: "ECOM",
    description: "Main e-commerce platform development",
    type: "software",
    lead: mockUsers[0],
    members: mockUsers,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-15"),
    status: "active",
    avatar: "/placeholder.svg",
  },
  {
    id: "2",
    name: "Mobile App",
    key: "MOBILE",
    description: "Mobile application for e-commerce",
    type: "software",
    lead: mockUsers[1],
    members: [mockUsers[1], mockUsers[2]],
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-15"),
    status: "active",
    avatar: "/placeholder.svg",
  },
]

const mockIssues: Issue[] = [
  {
    id: "1",
    key: "ECOM-1",
    summary: "Implement user authentication",
    description: "Add login and registration functionality",
    type: mockIssueTypes[0],
    status: mockIssueStatuses[1],
    priority: mockIssuePriorities[1],
    assignee: mockUsers[1],
    reporter: mockUsers[0],
    projectId: "1",
    sprintId: "1",
    labels: ["authentication", "security"],
    components: ["backend", "frontend"],
    storyPoints: 8,
    timeTracking: {
      originalEstimate: 16,
      remainingEstimate: 8,
      timeSpent: 8,
    },
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-15"),
    comments: [],
    attachments: [],
    subtasks: [],
  },
  {
    id: "2",
    key: "ECOM-2",
    summary: "Fix checkout bug",
    description: "Payment processing fails on mobile devices",
    type: mockIssueTypes[1],
    status: mockIssueStatuses[0],
    priority: mockIssuePriorities[0],
    assignee: mockUsers[2],
    reporter: mockUsers[0],
    projectId: "1",
    labels: ["bug", "mobile", "payment"],
    components: ["frontend"],
    storyPoints: 3,
    timeTracking: {
      originalEstimate: 6,
      remainingEstimate: 6,
      timeSpent: 0,
    },
    createdAt: new Date("2024-01-12"),
    updatedAt: new Date("2024-01-12"),
    comments: [],
    attachments: [],
    subtasks: [],
  },
]

const mockSprints: Sprint[] = [
  {
    id: "1",
    name: "Sprint 1",
    projectId: "1",
    goal: "Implement core authentication features",
    startDate: new Date("2024-01-08"),
    endDate: new Date("2024-01-22"),
    status: "active",
    issues: [mockIssues[0]],
    createdAt: new Date("2024-01-05"),
  },
]

export class JiraService {
  // Projects
  static async getAllProjects(): Promise<Project[]> {
    return mockProjects
  }

  static async getProjectById(id: string): Promise<Project | null> {
    return mockProjects.find((project) => project.id === id) || null
  }

  static async createProject(projectData: Omit<Project, "id" | "createdAt" | "updatedAt">): Promise<Project> {
    const newProject: Project = {
      ...projectData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    mockProjects.push(newProject)
    return newProject
  }

  // Issues
  static async getIssuesByProject(
    projectId: string,
    filters?: {
      status?: string
      assignee?: string
      type?: string
      sprint?: string
    },
  ): Promise<Issue[]> {
    let issues = mockIssues.filter((issue) => issue.projectId === projectId)

    if (filters?.status) {
      issues = issues.filter((issue) => issue.status.id === filters.status)
    }
    if (filters?.assignee) {
      issues = issues.filter((issue) => issue.assignee?.id === filters.assignee)
    }
    if (filters?.type) {
      issues = issues.filter((issue) => issue.type.id === filters.type)
    }
    if (filters?.sprint) {
      issues = issues.filter((issue) => issue.sprintId === filters.sprint)
    }

    return issues
  }

  static async getIssueById(id: string): Promise<Issue | null> {
    return mockIssues.find((issue) => issue.id === id) || null
  }

  static async createIssue(
    issueData: Omit<Issue, "id" | "key" | "createdAt" | "updatedAt" | "comments" | "attachments" | "subtasks">,
  ): Promise<Issue> {
    const project = await this.getProjectById(issueData.projectId)
    const issueCount = mockIssues.filter((i) => i.projectId === issueData.projectId).length + 1

    const newIssue: Issue = {
      ...issueData,
      id: Date.now().toString(),
      key: `${project?.key}-${issueCount}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      comments: [],
      attachments: [],
      subtasks: [],
    }
    mockIssues.push(newIssue)
    return newIssue
  }

  static async updateIssue(id: string, updates: Partial<Issue>): Promise<Issue | null> {
    const index = mockIssues.findIndex((issue) => issue.id === id)
    if (index === -1) return null

    mockIssues[index] = { ...mockIssues[index], ...updates, updatedAt: new Date() }
    return mockIssues[index]
  }

  // Sprints
  static async getSprintsByProject(projectId: string): Promise<Sprint[]> {
    return mockSprints.filter((sprint) => sprint.projectId === projectId)
  }

  static async getActiveSprintByProject(projectId: string): Promise<Sprint | null> {
    return mockSprints.find((sprint) => sprint.projectId === projectId && sprint.status === "active") || null
  }

  // Board
  static async getBoardByProject(projectId: string): Promise<Board> {
    return {
      id: "1",
      name: "Main Board",
      type: "scrum",
      projectId,
      columns: [
        { id: "1", name: "To Do", statusIds: ["1"] },
        { id: "2", name: "In Progress", statusIds: ["2"] },
        { id: "3", name: "In Review", statusIds: ["3"] },
        { id: "4", name: "Done", statusIds: ["4"] },
      ],
      filter: "",
      createdAt: new Date(),
    }
  }

  // Reference data
  static async getIssueTypes(): Promise<IssueType[]> {
    return mockIssueTypes
  }

  static async getIssueStatuses(): Promise<IssueStatus[]> {
    return mockIssueStatuses
  }

  static async getIssuePriorities(): Promise<IssuePriority[]> {
    return mockIssuePriorities
  }

  static async getUsers(): Promise<User[]> {
    return mockUsers
  }

  // Analytics
  static async getJiraAnalytics(): Promise<JiraAnalytics> {
    return {
      totalProjects: mockProjects.length,
      totalIssues: mockIssues.length,
      activeIssues: mockIssues.filter((i) => i.status.category !== "done").length,
      completedIssues: mockIssues.filter((i) => i.status.category === "done").length,
      averageResolutionTime: 5.2,
      issuesByType: [
        { type: "Story", count: 15 },
        { type: "Bug", count: 8 },
        { type: "Task", count: 12 },
        { type: "Epic", count: 3 },
      ],
      issuesByStatus: [
        { status: "To Do", count: 12 },
        { status: "In Progress", count: 8 },
        { status: "In Review", count: 4 },
        { status: "Done", count: 14 },
      ],
      issuesByPriority: [
        { priority: "Highest", count: 3 },
        { priority: "High", count: 8 },
        { priority: "Medium", count: 15 },
        { priority: "Low", count: 12 },
      ],
      sprintVelocity: [
        { sprint: "Sprint 1", completed: 25, committed: 30 },
        { sprint: "Sprint 2", completed: 28, committed: 32 },
        { sprint: "Sprint 3", completed: 22, committed: 25 },
      ],
      teamPerformance: [
        { user: "John Doe", completed: 15, inProgress: 3 },
        { user: "Sarah Wilson", completed: 12, inProgress: 4 },
        { user: "Mike Johnson", completed: 8, inProgress: 2 },
      ],
    }
  }
}
