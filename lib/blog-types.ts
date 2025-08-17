export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  featuredImage: string
  author: {
    id: string
    name: string
    avatar: string
    bio: string
  }
  category: BlogCategory
  tags: string[]
  publishedAt: Date
  updatedAt: Date
  status: "draft" | "published" | "archived"
  seo: {
    metaTitle: string
    metaDescription: string
    keywords: string[]
    canonicalUrl?: string
  }
  readTime: number
  views: number
  likes: number
  comments: BlogComment[]
}

export interface BlogCategory {
  id: string
  name: string
  slug: string
  description: string
  color: string
  postCount: number
}

export interface BlogComment {
  id: string
  postId: string
  author: {
    id: string
    name: string
    avatar: string
  }
  content: string
  createdAt: Date
  likes: number
  replies: BlogComment[]
  status: "approved" | "pending" | "spam"
}

export interface BlogAnalytics {
  totalPosts: number
  totalViews: number
  totalComments: number
  popularPosts: BlogPost[]
  topCategories: BlogCategory[]
  recentActivity: {
    date: string
    views: number
    comments: number
  }[]
}
