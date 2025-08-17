"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { aiService, type AIRecommendation } from "@/lib/ai-service"
import { Star, ShoppingCart, Heart, Sparkles } from "lucide-react"

interface ProductRecommendationsProps {
  userId?: string
  context?: any
  maxItems?: number
  className?: string
}

export function ProductRecommendations({ userId, context, maxItems = 6, className }: ProductRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadRecommendations()
  }, [userId, context])

  const loadRecommendations = async () => {
    setIsLoading(true)
    try {
      const recs = await aiService.getProductRecommendations(userId, context)
      setRecommendations(recs.slice(0, maxItems))
    } catch (error) {
      console.error("Failed to load recommendations:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddToCart = (productId: string) => {
    // Implementation for adding to cart
    console.log("Add to cart:", productId)
  }

  const handleAddToWishlist = (productId: string) => {
    // Implementation for adding to wishlist
    console.log("Add to wishlist:", productId)
  }

  if (isLoading) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-muted h-48 rounded-lg mb-3"></div>
                <div className="bg-muted h-4 rounded mb-2"></div>
                <div className="bg-muted h-3 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (recommendations.length === 0) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Sparkles className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No recommendations available at the moment.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Recommendations
          <Badge variant="secondary" className="ml-auto">
            Powered by AI
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((rec) => (
            <div key={rec.id} className="group relative">
              <Card className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative">
                  <img
                    src={rec.data.image || "/placeholder.svg"}
                    alt={rec.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary" className="text-xs">
                      {Math.round(rec.confidence * 100)}% match
                    </Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleAddToWishlist(rec.data.productId)}
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>

                <CardContent className="p-4">
                  <h3 className="font-semibold mb-1 line-clamp-1">{rec.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{rec.description}</p>

                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{rec.data.rating}</span>
                    </div>
                    <span className="text-lg font-bold text-primary">${rec.data.price}</span>
                  </div>

                  <div className="text-xs text-muted-foreground mb-3">{rec.data.reason}</div>

                  <Button size="sm" className="w-full" onClick={() => handleAddToCart(rec.data.productId)}>
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Button variant="outline" onClick={loadRecommendations}>
            <Sparkles className="h-4 w-4 mr-2" />
            Get More Recommendations
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
