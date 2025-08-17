"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { UserProfileCard } from "@/components/social/user-profile-card"
import { PostCard } from "@/components/social/post-card"
import { CommunityGroupCard } from "@/components/social/community-group-card"
import { socialService, type UserProfile, type Post, type CommunityGroup } from "@/lib/social-service"
import { Users, MessageSquare, Calendar, TrendingUp, Plus, Search, Filter } from "lucide-react"

export default function SocialPage() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [posts, setPosts] = useState<Post[]>([])
  const [groups, setGroups] = useState<CommunityGroup[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [newPostContent, setNewPostContent] = useState("")
  const [showCreatePost, setShowCreatePost] = useState(false)

  useEffect(() => {
    loadSocialData()
  }, [])

  const loadSocialData = async () => {
    setIsLoading(true)
    try {
      const [profileData, postsData, groupsData] = await Promise.all([
        socialService.getUserProfile("current-user"),
        socialService.getFeedPosts(),
        socialService.getCommunityGroups(),
      ])

      setUserProfile(profileData)
      setPosts(postsData)
      setGroups(groupsData)
    } catch (error) {
      console.error("Failed to load social data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreatePost = async () => {
    if (!newPostContent.trim() || !userProfile) return

    try {
      const newPost = await socialService.createPost({
        authorId: userProfile.id,
        authorName: userProfile.name,
        authorAvatar: userProfile.avatar,
        content: newPostContent,
        type: "text",
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false,
        isBookmarked: false,
        tags: [],
        visibility: "public",
      })

      setPosts([newPost, ...posts])
      setNewPostContent("")
      setShowCreatePost(false)
    } catch (error) {
      console.error("Failed to create post:", error)
    }
  }

  const handleLikePost = async (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
          : post,
      ),
    )
  }

  if (isLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Social Hub</h1>
          <p className="text-muted-foreground">Connect, share, and engage with the community</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button onClick={() => setShowCreatePost(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Post
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Community</h3>
              <p className="text-sm text-muted-foreground">{groups.length} groups</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-secondary/10 rounded-lg">
              <MessageSquare className="h-5 w-5 text-secondary" />
            </div>
            <div>
              <h3 className="font-semibold">Discussions</h3>
              <p className="text-sm text-muted-foreground">{posts.length} active posts</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Calendar className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold">Events</h3>
              <p className="text-sm text-muted-foreground">2 upcoming</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-chart-3/10 rounded-lg">
              <TrendingUp className="h-5 w-5 text-chart-3" />
            </div>
            <div>
              <h3 className="font-semibold">Trending</h3>
              <p className="text-sm text-muted-foreground">#entrepreneurship</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
          {/* Create Post */}
          {showCreatePost && (
            <Card>
              <CardHeader>
                <CardTitle>Create a Post</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="What's on your mind?"
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  rows={4}
                />
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowCreatePost(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreatePost} disabled={!newPostContent.trim()}>
                    Post
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Posts Feed */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Recent Posts</h2>
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={() => handleLikePost(post.id)}
                onComment={() => console.log("Comment on", post.id)}
                onShare={() => console.log("Share", post.id)}
                onBookmark={() => console.log("Bookmark", post.id)}
              />
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* User Profile */}
          {userProfile && <UserProfileCard profile={userProfile} isOwnProfile={true} />}

          {/* Community Groups */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Suggested Groups</h3>
            {groups.slice(0, 3).map((group) => (
              <CommunityGroupCard key={group.id} group={group} onJoin={() => console.log("Join group", group.id)} />
            ))}
          </div>

          {/* Trending Topics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Trending Topics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {["#entrepreneurship", "#technology", "#startup", "#innovation", "#networking"].map((topic, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary cursor-pointer hover:underline">{topic}</span>
                    <span className="text-xs text-muted-foreground">{Math.floor(Math.random() * 100) + 50} posts</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
