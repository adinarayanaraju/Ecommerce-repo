import type { BlogPost, BlogCategory, BlogAnalytics } from "./blog-types"

// Mock data for blog posts
const mockBlogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of E-commerce: Trends to Watch in 2024",
    slug: "future-of-ecommerce-2024",
    excerpt:
      "Discover the latest trends shaping the e-commerce landscape and how they impact online shopping experiences.",
    content: `<h2>Introduction</h2><p>The e-commerce industry continues to evolve at a rapid pace...</p>`,
    featuredImage: "/modern-ecommerce-technology.png",
    author: {
      id: "1",
      name: "Sarah Johnson",
      avatar: "/professional-woman-diverse.png",
      bio: "E-commerce strategist with 10+ years of experience",
    },
    category: {
      id: "1",
      name: "Technology",
      slug: "technology",
      description: "Latest tech trends and innovations",
      color: "bg-primary",
      postCount: 15,
    },
    tags: ["ecommerce", "technology", "trends", "2024"],
    publishedAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
    status: "published",
    seo: {
      metaTitle: "The Future of E-commerce: Trends to Watch in 2024",
      metaDescription:
        "Discover the latest trends shaping the e-commerce landscape and how they impact online shopping experiences.",
      keywords: ["ecommerce", "trends", "2024", "online shopping", "technology"],
    },
    readTime: 8,
    views: 1250,
    likes: 89,
    comments: [],
  },
  {
    id: "2",
    title: "Building Customer Loyalty in the Digital Age",
    slug: "building-customer-loyalty-digital-age",
    excerpt:
      "Learn effective strategies to build lasting relationships with your customers in today's competitive market.",
    content: `<h2>Understanding Customer Loyalty</h2><p>Customer loyalty has evolved significantly...</p>`,
    featuredImage: "/customer-loyalty-digital-marketing.png",
    author: {
      id: "2",
      name: "Michael Chen",
      avatar: "/professional-man.png",
      bio: "Digital marketing expert and customer experience consultant",
    },
    category: {
      id: "2",
      name: "Marketing",
      slug: "marketing",
      description: "Marketing strategies and customer engagement",
      color: "bg-secondary",
      postCount: 12,
    },
    tags: ["customer loyalty", "marketing", "digital", "retention"],
    publishedAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
    status: "published",
    seo: {
      metaTitle: "Building Customer Loyalty in the Digital Age - Marketing Guide",
      metaDescription:
        "Learn effective strategies to build lasting relationships with your customers in today's competitive market.",
      keywords: ["customer loyalty", "digital marketing", "customer retention", "engagement"],
    },
    readTime: 6,
    views: 980,
    likes: 67,
    comments: [],
  },
]

const mockCategories: BlogCategory[] = [
  {
    id: "1",
    name: "Technology",
    slug: "technology",
    description: "Latest tech trends and innovations",
    color: "bg-primary",
    postCount: 15,
  },
  {
    id: "2",
    name: "Marketing",
    slug: "marketing",
    description: "Marketing strategies and customer engagement",
    color: "bg-secondary",
    postCount: 12,
  },
  {
    id: "3",
    name: "Business",
    slug: "business",
    description: "Business insights and entrepreneurship",
    color: "bg-accent",
    postCount: 8,
  },
]

export class BlogService {
  // Blog Posts
  static async getAllPosts(filters?: {
    category?: string
    tag?: string
    status?: string
    limit?: number
  }): Promise<BlogPost[]> {
    let posts = [...mockBlogPosts]

    if (filters?.category) {
      posts = posts.filter((post) => post.category.slug === filters.category)
    }

    if (filters?.tag) {
      posts = posts.filter((post) => post.tags.includes(filters.tag))
    }

    if (filters?.status) {
      posts = posts.filter((post) => post.status === filters.status)
    }

    if (filters?.limit) {
      posts = posts.slice(0, filters.limit)
    }

    return posts.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
  }

  static async getPostBySlug(slug: string): Promise<BlogPost | null> {
    return mockBlogPosts.find((post) => post.slug === slug) || null
  }

  static async getPostById(id: string): Promise<BlogPost | null> {
    return mockBlogPosts.find((post) => post.id === id) || null
  }

  static async createPost(postData: Omit<BlogPost, "id" | "views" | "likes" | "comments">): Promise<BlogPost> {
    const newPost: BlogPost = {
      ...postData,
      id: Date.now().toString(),
      views: 0,
      likes: 0,
      comments: [],
    }
    mockBlogPosts.unshift(newPost)
    return newPost
  }

  static async updatePost(id: string, updates: Partial<BlogPost>): Promise<BlogPost | null> {
    const index = mockBlogPosts.findIndex((post) => post.id === id)
    if (index === -1) return null

    mockBlogPosts[index] = { ...mockBlogPosts[index], ...updates }
    return mockBlogPosts[index]
  }

  static async deletePost(id: string): Promise<boolean> {
    const index = mockBlogPosts.findIndex((post) => post.id === id)
    if (index === -1) return false

    mockBlogPosts.splice(index, 1)
    return true
  }

  // Categories
  static async getAllCategories(): Promise<BlogCategory[]> {
    return mockCategories
  }

  static async getCategoryBySlug(slug: string): Promise<BlogCategory | null> {
    return mockCategories.find((cat) => cat.slug === slug) || null
  }

  // Analytics
  static async getBlogAnalytics(): Promise<BlogAnalytics> {
    const totalPosts = mockBlogPosts.length
    const totalViews = mockBlogPosts.reduce((sum, post) => sum + post.views, 0)
    const totalComments = mockBlogPosts.reduce((sum, post) => sum + post.comments.length, 0)

    return {
      totalPosts,
      totalViews,
      totalComments,
      popularPosts: mockBlogPosts.slice(0, 5),
      topCategories: mockCategories.slice(0, 3),
      recentActivity: [
        { date: "2024-01-15", views: 450, comments: 12 },
        { date: "2024-01-14", views: 380, comments: 8 },
        { date: "2024-01-13", views: 520, comments: 15 },
      ],
    }
  }

  // Search
  static async searchPosts(query: string): Promise<BlogPost[]> {
    const searchTerm = query.toLowerCase()
    return mockBlogPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(searchTerm) ||
        post.excerpt.toLowerCase().includes(searchTerm) ||
        post.tags.some((tag) => tag.toLowerCase().includes(searchTerm)),
    )
  }
}
