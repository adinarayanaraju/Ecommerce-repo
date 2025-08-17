export interface UserProfile {
  id: string
  name: string
  email: string
  avatar?: string
  bio?: string
  location?: string
  website?: string
  joinedAt: Date
  followers: number
  following: number
  posts: number
  reputation: number
  badges: string[]
  interests: string[]
  socialLinks: {
    twitter?: string
    linkedin?: string
    github?: string
  }
}

export interface Post {
  id: string
  authorId: string
  authorName: string
  authorAvatar?: string
  content: string
  images?: string[]
  type: "text" | "image" | "video" | "poll" | "event"
  likes: number
  comments: number
  shares: number
  isLiked: boolean
  isBookmarked: boolean
  createdAt: Date
  updatedAt: Date
  tags: string[]
  visibility: "public" | "followers" | "private"
}

export interface Comment {
  id: string
  postId: string
  authorId: string
  authorName: string
  authorAvatar?: string
  content: string
  likes: number
  isLiked: boolean
  createdAt: Date
  replies: Comment[]
}

export interface CommunityGroup {
  id: string
  name: string
  description: string
  avatar?: string
  coverImage?: string
  memberCount: number
  postCount: number
  isPrivate: boolean
  category: string
  createdAt: Date
  admins: string[]
  moderators: string[]
  rules: string[]
  tags: string[]
}

export interface Event {
  id: string
  title: string
  description: string
  image?: string
  startDate: Date
  endDate: Date
  location: string
  isVirtual: boolean
  organizerId: string
  organizerName: string
  attendees: number
  maxAttendees?: number
  price?: number
  tags: string[]
  status: "upcoming" | "ongoing" | "completed" | "cancelled"
}

class SocialService {
  // User Profiles
  async getUserProfile(userId: string): Promise<UserProfile> {
    // Mock data - replace with actual API calls
    return {
      id: userId,
      name: "John Doe",
      email: "john@example.com",
      avatar: "/placeholder.svg",
      bio: "Full-stack developer passionate about creating amazing user experiences",
      location: "San Francisco, CA",
      website: "https://johndoe.dev",
      joinedAt: new Date("2023-01-15"),
      followers: 1250,
      following: 890,
      posts: 156,
      reputation: 4.8,
      badges: ["Top Contributor", "Early Adopter", "Community Helper"],
      interests: ["Technology", "Design", "Entrepreneurship", "Travel"],
      socialLinks: {
        twitter: "https://twitter.com/johndoe",
        linkedin: "https://linkedin.com/in/johndoe",
        github: "https://github.com/johndoe",
      },
    }
  }

  async updateUserProfile(userId: string, updates: Partial<UserProfile>): Promise<UserProfile> {
    // Implementation for updating user profile
    const currentProfile = await this.getUserProfile(userId)
    return { ...currentProfile, ...updates }
  }

  // Posts and Feed
  async getFeedPosts(userId?: string, limit = 20): Promise<Post[]> {
    // Mock data - replace with actual API calls
    return [
      {
        id: "post-1",
        authorId: "user-1",
        authorName: "Jane Smith",
        authorAvatar: "/placeholder.svg",
        content:
          "Just launched our new product! Excited to share this journey with the community. What do you think about the new features?",
        images: ["/placeholder.svg?height=300&width=500"],
        type: "text",
        likes: 45,
        comments: 12,
        shares: 8,
        isLiked: false,
        isBookmarked: false,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        tags: ["product", "launch", "startup"],
        visibility: "public",
      },
      {
        id: "post-2",
        authorId: "user-2",
        authorName: "Mike Johnson",
        authorAvatar: "/placeholder.svg",
        content:
          "Great networking event yesterday! Met so many talented professionals. The future of our industry looks bright! 🚀",
        type: "text",
        likes: 23,
        comments: 5,
        shares: 3,
        isLiked: true,
        isBookmarked: false,
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
        updatedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
        tags: ["networking", "event", "community"],
        visibility: "public",
      },
    ]
  }

  async createPost(post: Omit<Post, "id" | "createdAt" | "updatedAt">): Promise<Post> {
    const newPost: Post = {
      ...post,
      id: `post-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    return newPost
  }

  async likePost(postId: string, userId: string): Promise<void> {
    // Implementation for liking a post
  }

  async sharePost(postId: string, userId: string): Promise<void> {
    // Implementation for sharing a post
  }

  // Comments
  async getPostComments(postId: string): Promise<Comment[]> {
    return [
      {
        id: "comment-1",
        postId,
        authorId: "user-3",
        authorName: "Sarah Wilson",
        authorAvatar: "/placeholder.svg",
        content: "Congratulations on the launch! The features look amazing.",
        likes: 5,
        isLiked: false,
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
        replies: [],
      },
    ]
  }

  async addComment(comment: Omit<Comment, "id" | "createdAt" | "replies">): Promise<Comment> {
    const newComment: Comment = {
      ...comment,
      id: `comment-${Date.now()}`,
      createdAt: new Date(),
      replies: [],
    }
    return newComment
  }

  // Community Groups
  async getCommunityGroups(): Promise<CommunityGroup[]> {
    return [
      {
        id: "group-1",
        name: "Entrepreneurs Hub",
        description: "A community for entrepreneurs to share ideas, get feedback, and network",
        avatar: "/placeholder.svg",
        memberCount: 2500,
        postCount: 1250,
        isPrivate: false,
        category: "Business",
        createdAt: new Date("2023-01-01"),
        admins: ["user-1"],
        moderators: ["user-2", "user-3"],
        rules: [
          "Be respectful to all members",
          "No spam or self-promotion without permission",
          "Stay on topic",
          "Help others when you can",
        ],
        tags: ["entrepreneurship", "startup", "business", "networking"],
      },
      {
        id: "group-2",
        name: "Tech Innovators",
        description: "Discussing the latest in technology and innovation",
        avatar: "/placeholder.svg",
        memberCount: 1800,
        postCount: 890,
        isPrivate: false,
        category: "Technology",
        createdAt: new Date("2023-02-15"),
        admins: ["user-4"],
        moderators: ["user-5"],
        rules: [
          "Share knowledge and learn from others",
          "No hate speech or discrimination",
          "Cite sources when sharing information",
        ],
        tags: ["technology", "innovation", "AI", "development"],
      },
    ]
  }

  // Events
  async getUpcomingEvents(): Promise<Event[]> {
    return [
      {
        id: "event-1",
        title: "Annual Tech Conference 2024",
        description:
          "Join us for the biggest tech conference of the year featuring industry leaders and innovative startups",
        image: "/placeholder.svg?height=200&width=400",
        startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        endDate: new Date(Date.now() + 32 * 24 * 60 * 60 * 1000), // 32 days from now
        location: "San Francisco Convention Center",
        isVirtual: false,
        organizerId: "user-1",
        organizerName: "Tech Events Inc.",
        attendees: 450,
        maxAttendees: 1000,
        price: 299,
        tags: ["conference", "technology", "networking"],
        status: "upcoming",
      },
      {
        id: "event-2",
        title: "Virtual Startup Pitch Night",
        description: "Watch promising startups pitch their ideas to investors",
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000), // 3 hours later
        location: "Online",
        isVirtual: true,
        organizerId: "user-2",
        organizerName: "Startup Community",
        attendees: 120,
        tags: ["startup", "pitch", "virtual", "investors"],
        status: "upcoming",
      },
    ]
  }

  // Social Actions
  async followUser(userId: string, targetUserId: string): Promise<void> {
    // Implementation for following a user
  }

  async joinGroup(userId: string, groupId: string): Promise<void> {
    // Implementation for joining a group
  }

  async attendEvent(userId: string, eventId: string): Promise<void> {
    // Implementation for attending an event
  }
}

export const socialService = new SocialService()
