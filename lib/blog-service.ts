import type { BlogPost, BlogCategory, BlogAnalytics } from "./blog-types"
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
let mockBlogPosts: BlogPost[] | null = null
let mockCategories: BlogCategory[] | null = null

async function getBlogPosts(): Promise<BlogPost[]> {
  if (mockBlogPosts) {
    return mockBlogPosts
  }
  const postsData = await readData<{ publishedAt: string; updatedAt: string }[]>("blog-posts.json")
  mockBlogPosts = postsData.map((post) => ({
    ...post,
    publishedAt: new Date(post.publishedAt),
    updatedAt: new Date(post.updatedAt),
  })) as BlogPost[]
  return mockBlogPosts
}

async function getCategories(): Promise<BlogCategory[]> {
  if (mockCategories) {
    return mockCategories
  }
  mockCategories = await readData<BlogCategory[]>("blog-categories.json")
  return mockCategories
}

export class BlogService {
  // Blog Posts
  static async getAllPosts(filters?: {
    category?: string
    tag?: string
    status?: string
    limit?: number
  }): Promise<BlogPost[]> {
    let posts = await getBlogPosts()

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
    const posts = await getBlogPosts()
    return posts.find((post) => post.slug === slug) || null
  }

  static async getPostById(id: string): Promise<BlogPost | null> {
    const posts = await getBlogPosts()
    return posts.find((post) => post.id === id) || null
  }

  static async createPost(postData: Omit<BlogPost, "id" | "views" | "likes" | "comments">): Promise<BlogPost> {
    throw new Error("createPost is not implemented for static JSON data.")
  }

  static async updatePost(id: string, updates: Partial<BlogPost>): Promise<BlogPost | null> {
    throw new Error("updatePost is not implemented for static JSON data.")
  }

  static async deletePost(id: string): Promise<boolean> {
    throw new Error("deletePost is not implemented for static JSON data.")
  }

  // Categories
  static async getAllCategories(): Promise<BlogCategory[]> {
    return getCategories()
  }

  static async getCategoryBySlug(slug: string): Promise<BlogCategory | null> {
    const categories = await getCategories()
    return categories.find((cat) => cat.slug === slug) || null
  }

  // Analytics
  static async getBlogAnalytics(): Promise<BlogAnalytics> {
    const posts = await getBlogPosts()
    const categories = await getCategories()
    const totalPosts = posts.length
    const totalViews = posts.reduce((sum, post) => sum + post.views, 0)
    const totalComments = posts.reduce((sum, post) => sum + post.comments.length, 0)

    return {
      totalPosts,
      totalViews,
      totalComments,
      popularPosts: posts.slice(0, 5),
      topCategories: categories.slice(0, 3),
      recentActivity: [
        { date: "2024-01-15", views: 450, comments: 12 },
        { date: "2024-01-14", views: 380, comments: 8 },
        { date: "2024-01-13", views: 520, comments: 15 },
      ],
    }
  }

  // Search
  static async searchPosts(query: string): Promise<BlogPost[]> {
    const posts = await getBlogPosts()
    const searchTerm = query.toLowerCase()
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(searchTerm) ||
        post.excerpt.toLowerCase().includes(searchTerm) ||
        post.tags.some((tag) => tag.toLowerCase().includes(searchTerm)),
    )
  }
}
