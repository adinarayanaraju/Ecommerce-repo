"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import type { BlogPost, Project } from "@/lib/blog-types"
import { MainHeader } from "@/components/layout/main-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ShoppingBag, BookOpen, Kanban, Users, CheckCircle } from "lucide-react"

export default function HomePage() {
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([])
  const [recentProjects, setRecentProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadHomeData()
  }, [])

  const loadHomeData = async () => {
    try {
      setLoading(true)
      const [postsRes, projectsRes] = await Promise.all([
        fetch("/api/blog/posts?limit=3"),
        fetch("/api/jira/projects"),
      ])
      const posts = await postsRes.json()
      const projects = await projectsRes.json()
      setFeaturedPosts(posts)
      setRecentProjects(projects.slice(0, 2))
    } catch (error) {
      console.error("Failed to load home data:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <MainHeader />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Complete Business Platform
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Everything you need to run your business: E-commerce, Content Management, and Project Collaboration - all in
            one integrated platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" className="w-full sm:w-auto">
                <ShoppingBag className="h-5 w-5 mr-2" />
                Start Shopping
              </Button>
            </Link>
            <Link href="/projects">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                <Kanban className="h-5 w-5 mr-2" />
                Manage Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Integrated Business Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* E-commerce */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>E-commerce Platform</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Complete online store with product management, secure payments, and order tracking.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Multi-payment gateways</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Inventory management</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Analytics & reporting</span>
                  </div>
                </div>
                <Link href="/products" className="block mt-4">
                  <Button variant="outline" className="w-full bg-transparent">
                    Explore Store
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Blog System */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Content Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Professional blog system with SEO optimization and content analytics.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>SEO optimization</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Content analytics</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Comment system</span>
                  </div>
                </div>
                <Link href="/blog" className="block mt-4">
                  <Button variant="outline" className="w-full bg-transparent">
                    Read Articles
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Project Management */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Kanban className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Project Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  JIRA-like project management with kanban boards and team collaboration.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Kanban boards</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Sprint management</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Team collaboration</span>
                  </div>
                </div>
                <Link href="/projects" className="block mt-4">
                  <Button variant="outline" className="w-full bg-transparent">
                    View Projects
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">10K+</div>
              <div className="text-sm text-muted-foreground">Products</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Blog Articles</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">100+</div>
              <div className="text-sm text-muted-foreground">Active Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50K+</div>
              <div className="text-sm text-muted-foreground">Happy Users</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Featured Blog Posts */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Latest Articles</h3>
                <Link href="/blog">
                  <Button variant="ghost" size="sm">
                    View All
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
              <div className="space-y-4">
                {loading
                  ? [...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-20 bg-muted rounded"></div>
                      </div>
                    ))
                  : featuredPosts.map((post) => (
                      <Card key={post.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex gap-4">
                            <div className="relative h-16 w-16 rounded-lg overflow-hidden flex-shrink-0">
                              <Image
                                src={post.featuredImage || "/placeholder.svg"}
                                alt={post.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <Link href={`/blog/${post.slug}`}>
                                <h4 className="font-semibold hover:text-primary transition-colors line-clamp-1">
                                  {post.title}
                                </h4>
                              </Link>
                              <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{post.excerpt}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="secondary" className="text-xs">
                                  {post.category.name}
                                </Badge>
                                <span className="text-xs text-muted-foreground">{post.readTime} min read</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
              </div>
            </div>

            {/* Recent Projects */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Active Projects</h3>
                <Link href="/projects">
                  <Button variant="ghost" size="sm">
                    View All
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
              <div className="space-y-4">
                {loading
                  ? [...Array(2)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-32 bg-muted rounded"></div>
                      </div>
                    ))
                  : recentProjects.map((project) => (
                      <Card key={project.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <Link href={`/projects/${project.id}`}>
                                <h4 className="font-semibold hover:text-primary transition-colors">{project.name}</h4>
                              </Link>
                              <p className="text-sm text-muted-foreground">{project.key}</p>
                            </div>
                            <Badge variant={project.status === "active" ? "default" : "secondary"}>
                              {project.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{project.description}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">{project.members.length} members</span>
                            </div>
                            <Link href={`/projects/${project.id}/board`}>
                              <Button variant="outline" size="sm">
                                View Board
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary/5">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of businesses using our integrated platform to grow their operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started Free
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t bg-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-semibold mb-4">EcomPlatform</h4>
              <p className="text-sm text-muted-foreground">Complete business platform for modern companies.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <div className="space-y-2 text-sm">
                <Link href="/products" className="block text-muted-foreground hover:text-foreground">
                  All Products
                </Link>
                <Link href="/categories" className="block text-muted-foreground hover:text-foreground">
                  Categories
                </Link>
                <Link href="/deals" className="block text-muted-foreground hover:text-foreground">
                  Deals
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Content</h4>
              <div className="space-y-2 text-sm">
                <Link href="/blog" className="block text-muted-foreground hover:text-foreground">
                  Blog
                </Link>
                <Link href="/guides" className="block text-muted-foreground hover:text-foreground">
                  Guides
                </Link>
                <Link href="/resources" className="block text-muted-foreground hover:text-foreground">
                  Resources
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <div className="space-y-2 text-sm">
                <Link href="/projects" className="block text-muted-foreground hover:text-foreground">
                  Projects
                </Link>
                <Link href="/teams" className="block text-muted-foreground hover:text-foreground">
                  Teams
                </Link>
                <Link href="/integrations" className="block text-muted-foreground hover:text-foreground">
                  Integrations
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 EcomPlatform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
