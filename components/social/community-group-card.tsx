"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { CommunityGroup } from "@/lib/social-service"
import { Users, MessageSquare, Lock, Globe } from "lucide-react"

interface CommunityGroupCardProps {
  group: CommunityGroup
  onJoin?: () => void
  className?: string
}

export function CommunityGroupCard({ group, onJoin, className }: CommunityGroupCardProps) {
  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={group.avatar || "/placeholder.svg"} />
            <AvatarFallback>{group.name.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-lg">{group.name}</CardTitle>
              {group.isPrivate ? (
                <Lock className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Globe className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
            <Badge variant="outline" className="text-xs">
              {group.category}
            </Badge>
          </div>

          <Button size="sm" onClick={onJoin}>
            Join Group
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{group.description}</p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            {group.memberCount.toLocaleString()} members
          </div>
          <div className="flex items-center gap-1">
            <MessageSquare className="h-4 w-4" />
            {group.postCount.toLocaleString()} posts
          </div>
        </div>

        {/* Tags */}
        {group.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {group.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
            {group.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{group.tags.length - 3} more
              </Badge>
            )}
          </div>
        )}

        {/* Rules Preview */}
        {group.rules.length > 0 && (
          <div className="text-xs text-muted-foreground">
            <span className="font-medium">Rules:</span> {group.rules[0]}
            {group.rules.length > 1 && ` and ${group.rules.length - 1} more...`}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
