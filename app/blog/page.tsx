"use client"

import { useState, useEffect } from "react"
import type { BlogPost, BlogCategory } from "@/lib/blog-types"
import { BlogCard } from "@/components/blog/blog-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search } from "lucide-react"

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [categories, setCategories] = useState<BlogCategory[]>([])
  const [featuredPost, setFeaturedPost] = useState<BlogPost | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadBlogData()
  }, [selectedCategory])

  const loadBlogData = async () => {
    try {
      setLoading(true)
      const postsUrl = selectedCategory
        ? `/api/blog/posts?category=${selectedCategory}`
        : "/api/blog/posts"
      const [postsRes, categoriesRes] = await Promise.all([
        fetch(postsUrl),
        fetch("/api/blog/categories"),
      ])

      const allPosts = await postsRes.json()
      const allCategories = await categoriesRes.json()

      setPosts(allPosts.slice(1)) // Skip first post for featured
      setFeaturedPost(allPosts[0] || null)
      setCategories(allCategories)
    } catch (error) {
      console.error("Failed to load blog data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadBlogData()
      return
    }

    try {
      const res = await fetch(`/api/blog/search?q=${searchQuery}`)
      const searchResults = await res.json()
      setPosts(searchResults.slice(1))
      setFeaturedPost(searchResults[0] || null)
    } catch (error) {
      console.error("Search failed:", error)
    }
  }

  const handleCategoryFilter = (categorySlug: string) => {
    setSelectedCategory(categorySlug === selectedCategory ? "" : categorySlug)
    setSearchQuery("")
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-muted rounded w-1/3"></div>
          <div className="h-64 bg-muted rounded"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-80 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Our Blog</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover insights, trends, and expert advice to help grow your business
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex gap-4 max-w-md mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>
          <Button onClick={handleSearch}>
            <Search className="h-4 w-4" />
          </Button>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            variant={selectedCategory === "" ? "default" : "outline"}
            size="sm"
            onClick={() => handleCategoryFilter("")}
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.slug ? "default" : "outline"}
              size="sm"
              onClick={() => handleCategoryFilter(category.slug)}
            >
              {category.name}
              <Badge variant="secondary" className="ml-2">
                {category.postCount}
              </Badge>
            </Button>
          ))}
        </div>
      </div>

      {/* Featured Post */}
      {featuredPost && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured Article</h2>
          <BlogCard post={featuredPost} variant="featured" />
        </div>
      )}

      {/* Blog Posts Grid */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6">Latest Articles</h2>
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No articles found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
