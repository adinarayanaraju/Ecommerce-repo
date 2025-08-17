"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { UserProfile } from "@/lib/social-service"
import { MapPin, Globe, Calendar, Users, MessageSquare, Star, Award } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface UserProfileCardProps {
  profile: UserProfile
  isOwnProfile?: boolean
  onFollow?: () => void
  onMessage?: () => void
  className?: string
}

export function UserProfileCard({
  profile,
  isOwnProfile = false,
  onFollow,
  onMessage,
  className,
}: UserProfileCardProps) {
  return (
    <Card className={className}>
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={profile.avatar || "/placeholder.svg"} />
            <AvatarFallback className="text-lg">{profile.name.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-2">
            <div>
              <h3 className="text-xl font-bold">{profile.name}</h3>
              <p className="text-muted-foreground">{profile.email}</p>
            </div>

            {profile.bio && <p className="text-sm">{profile.bio}</p>}

            <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
              {profile.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {profile.location}
                </div>
              )}
              {profile.website && (
                <div className="flex items-center gap-1">
                  <Globe className="h-3 w-3" />
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Website
                  </a>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                Joined {formatDistanceToNow(profile.joinedAt, { addSuffix: true })}
              </div>
            </div>
          </div>

          {!isOwnProfile && (
            <div className="flex gap-2">
              <Button size="sm" onClick={onFollow}>
                <Users className="h-4 w-4 mr-1" />
                Follow
              </Button>
              <Button variant="outline" size="sm" onClick={onMessage}>
                <MessageSquare className="h-4 w-4 mr-1" />
                Message
              </Button>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-lg font-bold">{profile.posts}</div>
            <div className="text-xs text-muted-foreground">Posts</div>
          </div>
          <div>
            <div className="text-lg font-bold">{profile.followers}</div>
            <div className="text-xs text-muted-foreground">Followers</div>
          </div>
          <div>
            <div className="text-lg font-bold">{profile.following}</div>
            <div className="text-xs text-muted-foreground">Following</div>
          </div>
          <div className="flex items-center justify-center gap-1">
            <Star className="h-4 w-4 text-yellow-500" />
            <div className="text-lg font-bold">{profile.reputation}</div>
          </div>
        </div>

        {/* Badges */}
        {profile.badges.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2 flex items-center gap-1">
              <Award className="h-4 w-4" />
              Badges
            </h4>
            <div className="flex flex-wrap gap-1">
              {profile.badges.map((badge, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {badge}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Interests */}
        {profile.interests.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2">Interests</h4>
            <div className="flex flex-wrap gap-1">
              {profile.interests.map((interest, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {interest}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Social Links */}
        {Object.keys(profile.socialLinks).length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2">Social Links</h4>
            <div className="flex gap-2">
              {profile.socialLinks.twitter && (
                <Button variant="outline" size="sm" asChild>
                  <a href={profile.socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                    Twitter
                  </a>
                </Button>
              )}
              {profile.socialLinks.linkedin && (
                <Button variant="outline" size="sm" asChild>
                  <a href={profile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </Button>
              )}
              {profile.socialLinks.github && (
                <Button variant="outline" size="sm" asChild>
                  <a href={profile.socialLinks.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </Button>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
