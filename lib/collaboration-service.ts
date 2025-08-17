import { io, type Socket } from "socket.io-client"

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  status: "online" | "away" | "offline"
  lastSeen: Date
}

export interface ChatMessage {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  content: string
  timestamp: Date
  type: "text" | "file" | "system"
  edited?: boolean
  reactions?: { emoji: string; users: string[] }[]
}

export interface CollaborationRoom {
  id: string
  name: string
  type: "project" | "document" | "general"
  participants: User[]
  messages: ChatMessage[]
  createdAt: Date
}

export interface DocumentCollaboration {
  documentId: string
  activeUsers: User[]
  cursors: { userId: string; position: number; selection?: { start: number; end: number } }[]
  changes: { userId: string; change: any; timestamp: Date }[]
}

class CollaborationService {
  private socket: Socket | null = null
  private currentUser: User | null = null

  connect(user: User) {
    this.currentUser = user
    this.socket = io(process.env.NEXT_PUBLIC_COLLABORATION_SERVER || "ws://localhost:3001")

    this.socket.emit("user:join", user)

    return this.socket
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
    }
  }

  // Real-time messaging
  sendMessage(roomId: string, content: string, type: "text" | "file" = "text") {
    if (!this.socket || !this.currentUser) return

    const message: Omit<ChatMessage, "id"> = {
      userId: this.currentUser.id,
      userName: this.currentUser.name,
      userAvatar: this.currentUser.avatar,
      content,
      timestamp: new Date(),
      type,
    }

    this.socket.emit("message:send", { roomId, message })
  }

  // Document collaboration
  joinDocument(documentId: string) {
    if (!this.socket) return
    this.socket.emit("document:join", { documentId, user: this.currentUser })
  }

  sendDocumentChange(documentId: string, change: any) {
    if (!this.socket) return
    this.socket.emit("document:change", { documentId, change, userId: this.currentUser?.id })
  }

  updateCursor(documentId: string, position: number, selection?: { start: number; end: number }) {
    if (!this.socket) return
    this.socket.emit("cursor:update", { documentId, userId: this.currentUser?.id, position, selection })
  }

  // Presence management
  updateStatus(status: User["status"]) {
    if (!this.socket) return
    this.socket.emit("user:status", { userId: this.currentUser?.id, status })
  }

  // Room management
  createRoom(name: string, type: CollaborationRoom["type"]) {
    if (!this.socket) return
    this.socket.emit("room:create", { name, type, creator: this.currentUser })
  }

  joinRoom(roomId: string) {
    if (!this.socket) return
    this.socket.emit("room:join", { roomId, user: this.currentUser })
  }

  leaveRoom(roomId: string) {
    if (!this.socket) return
    this.socket.emit("room:leave", { roomId, userId: this.currentUser?.id })
  }
}

export const collaborationService = new CollaborationService()
