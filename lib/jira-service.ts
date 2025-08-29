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
import fs from "fs/promises"
import path from "path"

// Path to the data files
const dataPath = path.join(process.cwd(), "data")

// Helper function to read and parse JSON data
async function readData<T>(filename: string): Promise<T> {
  const filePath = path.join(dataPath, filename)
  const jsonData = await fs.readFile(filePath, "utf-8")
  return JSON.parse(jsonData)
}

// In-memory cache for the data
let users: User[] | null = null
let issueTypes: IssueType[] | null = null
let issueStatuses: IssueStatus[] | null = null
let issuePriorities: IssuePriority[] | null = null
let projects: Project[] | null = null
let issues: Issue[] | null = null
let sprints: Sprint[] | null = null

async function getUsers(): Promise<User[]> {
  if (users) return users
  users = await readData<User[]>("jira-users.json")
  return users
}

async function getIssueTypes(): Promise<IssueType[]> {
  if (issueTypes) return issueTypes
  issueTypes = await readData<IssueType[]>("jira-issue-types.json")
  return issueTypes
}

async function getIssueStatuses(): Promise<IssueStatus[]> {
  if (issueStatuses) return issueStatuses
  issueStatuses = await readData<IssueStatus[]>("jira-issue-statuses.json")
  return issueStatuses
}

async function getIssuePriorities(): Promise<IssuePriority[]> {
  if (issuePriorities) return issuePriorities
  issuePriorities = await readData<IssuePriority[]>("jira-issue-priorities.json")
  return issuePriorities
}

async function getIssues(): Promise<Issue[]> {
  if (issues) return issues

  const [
    issuesData,
    allUsers,
    allIssueTypes,
    allIssueStatuses,
    allIssuePriorities,
  ] = await Promise.all([
    readData<any[]>("jira-issues.json"),
    getUsers(),
    getIssueTypes(),
    getIssueStatuses(),
    getIssuePriorities(),
  ])

  const userMap = new Map(allUsers.map((u) => [u.id, u]))
  const typeMap = new Map(allIssueTypes.map((t) => [t.id, t]))
  const statusMap = new Map(allIssueStatuses.map((s) => [s.id, s]))
  const priorityMap = new Map(allIssuePriorities.map((p) => [p.id, p]))

  issues = issuesData.map((issue) => ({
    ...issue,
    type: typeMap.get(issue.type),
    status: statusMap.get(issue.status),
    priority: priorityMap.get(issue.priority),
    assignee: issue.assignee ? userMap.get(issue.assignee) : undefined,
    reporter: userMap.get(issue.reporter),
    createdAt: new Date(issue.createdAt),
    updatedAt: new Date(issue.updatedAt),
  }))
  return issues
}

async function getProjects(): Promise<Project[]> {
  if (projects) return projects

  const [projectsData, allUsers] = await Promise.all([
    readData<any[]>("jira-projects.json"),
    getUsers(),
  ])

  const userMap = new Map(allUsers.map((u) => [u.id, u]))

  projects = projectsData.map((project) => ({
    ...project,
    lead: userMap.get(project.lead),
    members: project.members.map((id: string) => userMap.get(id)),
    createdAt: new Date(project.createdAt),
    updatedAt: new Date(project.updatedAt),
  }))
  return projects
}

async function getSprints(): Promise<Sprint[]> {
  if (sprints) return sprints

  const [sprintsData, allIssues] = await Promise.all([
    readData<any[]>("jira-sprints.json"),
    getIssues(),
  ])

  const issueMap = new Map(allIssues.map((i) => [i.id, i]))

  sprints = sprintsData.map((sprint) => ({
    ...sprint,
    issues: sprint.issues.map((id: string) => issueMap.get(id)),
    startDate: new Date(sprint.startDate),
    endDate: new Date(sprint.endDate),
    createdAt: new Date(sprint.createdAt),
  }))
  return sprints
}

export class JiraService {
  // Projects
  static async getAllProjects(): Promise<Project[]> {
    return getProjects()
  }

  static async getProjectById(id: string): Promise<Project | null> {
    const projects = await getProjects()
    return projects.find((project) => project.id === id) || null
  }

  static async createProject(projectData: Omit<Project, "id" | "createdAt" | "updatedAt">): Promise<Project> {
    throw new Error("createProject is not implemented for static JSON data.")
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
    let allIssues = await getIssues()
    let issues = allIssues.filter((issue) => issue.projectId === projectId)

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
    const issues = await getIssues()
    return issues.find((issue) => issue.id === id) || null
  }

  static async createIssue(
    issueData: Omit<Issue, "id" | "key" | "createdAt" | "updatedAt" | "comments" | "attachments" | "subtasks">,
  ): Promise<Issue> {
    throw new Error("createIssue is not implemented for static JSON data.")
  }

  static async updateIssue(id: string, updates: Partial<Issue>): Promise<Issue | null> {
    throw new Error("updateIssue is not implemented for static JSON data.")
  }

  // Sprints
  static async getSprintsByProject(projectId: string): Promise<Sprint[]> {
    const sprints = await getSprints()
    return sprints.filter((sprint) => sprint.projectId === projectId)
  }

  static async getActiveSprintByProject(projectId: string): Promise<Sprint | null> {
    const sprints = await getSprints()
    return sprints.find((sprint) => sprint.projectId === projectId && sprint.status === "active") || null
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
    return getIssueTypes()
  }

  static async getIssueStatuses(): Promise<IssueStatus[]> {
    return getIssueStatuses()
  }

  static async getIssuePriorities(): Promise<IssuePriority[]> {
    return getIssuePriorities()
  }

  static async getUsers(): Promise<User[]> {
    return getUsers()
  }

  // Analytics
  static async getJiraAnalytics(): Promise<JiraAnalytics> {
    const allProjects = await getProjects()
    const allIssues = await getIssues()
    return {
      totalProjects: allProjects.length,
      totalIssues: allIssues.length,
      activeIssues: allIssues.filter((i) => i.status.category !== "done").length,
      completedIssues: allIssues.filter((i) => i.status.category === "done").length,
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
