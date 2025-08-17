"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Post } from "@/lib/social-service"
import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface PostCardProps {
  post: Post
  onLike?: () => void
  onComment?: () => void
  onShare?: () => void
  onBookmark?: () => void
  className?: string
}

export function PostCard({ post, onLike, onComment, onShare, onBookmark, className }: PostCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const shouldTruncate = post.content.length > 300
  const displayContent = shouldTruncate && !isExpanded ? post.content.slice(0, 300) + "..." : post.content

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={post.authorAvatar || "/placeholder.svg"} />
              <AvatarFallback>{post.authorName.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <h4 className="font-semibold">{post.authorName}</h4>
              <p className="text-sm text-muted-foreground">
                {formatDistanceToNow(post.createdAt, { addSuffix: true })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {post.visibility}
            </Badge>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Content */}
        <div className="space-y-2">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{displayContent}</p>

          {shouldTruncate && (
            <Button
              variant="link"
              size="sm"
              className="p-0 h-auto text-primary"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? "Show less" : "Show more"}
            </Button>
          )}
        </div>

        {/* Images */}
        {post.images && post.images.length > 0 && (
          <div className="space-y-2">
            <div className="grid grid-cols-1 gap-2">
              {post.images.map((image, index) => (
                <div key={index} className="relative rounded-lg overflow-hidden">
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Post image ${index + 1}`}
                    className="w-full h-64 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {post.tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                #{tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className={`gap-2 ${post.isLiked ? "text-red-500" : ""}`}
              onClick={onLike}
            >
              <Heart className={`h-4 w-4 ${post.isLiked ? "fill-current" : ""}`} />
              {post.likes}
            </Button>

            <Button variant="ghost" size="sm" className="gap-2" onClick={onComment}>
              <MessageCircle className="h-4 w-4" />
              {post.comments}
            </Button>

            <Button variant="ghost" size="sm" className="gap-2" onClick={onShare}>
              <Share className="h-4 w-4" />
              {post.shares}
            </Button>
          </div>

          <Button variant="ghost" size="sm" className={post.isBookmarked ? "text-primary" : ""} onClick={onBookmark}>
            <Bookmark className={`h-4 w-4 ${post.isBookmarked ? "fill-current" : ""}`} />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
