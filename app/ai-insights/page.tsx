"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ProductRecommendations } from "@/components/ai/product-recommendations"
import { SmartSearch } from "@/components/ai/smart-search"
import { PredictiveAnalytics } from "@/components/ai/predictive-analytics"
import { Brain, MessageSquare, Search, TrendingUp, Sparkles, Zap } from "lucide-react"

export default function AIInsightsPage() {
  const [isChatbotMinimized, setIsChatbotMinimized] = useState(true)
  const [searchResults, setSearchResults] = useState<any[]>([])

  const handleSearch = (query: string, results: any[]) => {
    setSearchResults(results)
  }

  const aiFeatures = [
    {
      icon: MessageSquare,
      title: "AI Assistant",
      description: "Get instant help with product recommendations and support",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Search,
      title: "Smart Search",
      description: "Find products faster with AI-powered search suggestions",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: TrendingUp,
      title: "Predictive Analytics",
      description: "Forecast trends and make data-driven decisions",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: Sparkles,
      title: "Personalized Recommendations",
      description: "Discover products tailored to your preferences",
      color: "bg-orange-100 text-orange-600"
    }
  ]

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Brain className="h-8 w-8 text-primary" />
            AI Insights Hub
          </h1>
          <p className="text-muted-foreground">
            Harness the power of artificial intelligence for smarter business decisions
          </p>
        </div>
        <Button onClick={() => setIsChatbotMinimized(false)}>
          <MessageSquare className="h-4 w-4 mr-2" />
          Open AI Assistant
        </Button>
      </div>

      {/* AI Features Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {aiFeatures.map((feature, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded-lg ${feature.color}`}>
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{feature.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Smart Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            AI-Powered Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <SmartSearch onSearch={handleSearch} className="max-w-2xl" />
          
          {searchResults.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold mb-4">Search Results</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {searchResults.slice(0, 6).map((result, index) => (
                  <Card key={index} className="overflow-hidden">
                    <img
                      src={result.image || "/placeholder.svg"}
                      alt={result.title}
                      className="w-full h-32 object-cover"
                    />
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-1 line-clamp-1">{result.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                        {result.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-primary">${result.price}</span>
                        <span className="text-xs text-muted-foreground">
                          {Math.round(result.relevanceScore * 100)}% match
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Product Recommendations */}
        <ProductRecommendations maxItems={6} />

        {/* Predictive Analytics */}
        <PredictiveAnalytics />
      </div>

      {/* AI Capabilities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            AI Capabilities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Machine Learning Features</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Personalized product recommendations
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Intelligent search with auto-suggestions
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Predictive sales forecasting
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounde\
