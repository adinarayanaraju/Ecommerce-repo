import Link from "next/link"
import Image from "next/image"
import type { BlogPost } from "@/lib/blog-types"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, Eye, Heart } from "lucide-react"

interface BlogCardProps {
  post: BlogPost
  variant?: "default" | "featured" | "compact"
}

export function BlogCard({ post, variant = "default" }: BlogCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date)
  }

  if (variant === "featured") {
    return (
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        <div className="relative h-64">
          <Image src={post.featuredImage || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
          <div className="absolute top-4 left-4">
            <Badge className={`${post.category.color} text-white`}>{post.category.name}</Badge>
          </div>
        </div>
        <CardContent className="p-6">
          <Link href={`/blog/${post.slug}`}>
            <h2 className="text-2xl font-bold mb-3 hover:text-primary transition-colors">{post.title}</h2>
          </Link>
          <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(post.publishedAt)}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readTime} min read
            </div>
            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              {post.views}
            </div>
          </div>
        </CardContent>
        <CardFooter className="px-6 py-4 border-t bg-muted/50">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm">{post.author.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Heart className="h-4 w-4" />
              {post.likes}
            </div>
          </div>
        </CardFooter>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative h-48">
        <Image src={post.featuredImage || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
        <div className="absolute top-3 left-3">
          <Badge className={`${post.category.color} text-white text-xs`}>{post.category.name}</Badge>
        </div>
      </div>
      <CardContent className="p-4">
        <Link href={`/blog/${post.slug}`}>
          <h3 className="font-semibold mb-2 hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
        </Link>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{post.excerpt}</p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-3 w-3" />
            {formatDate(post.publishedAt)}
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3 w-3" />
            {post.readTime}m
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
