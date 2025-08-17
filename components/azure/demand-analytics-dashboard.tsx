"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AzureAnalyticsService, type ProductDemandData } from "@/lib/azure/analytics-service"
import { TrendingUp, Eye, Users, MousePointer, BarChart3 } from "lucide-react"

export function DemandAnalyticsDashboard() {
  const [insights, setInsights] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [selectedTimeframe, setSelectedTimeframe] = useState<"today" | "week" | "month">("today")

  useEffect(() => {
    loadDemandInsights()
  }, [])

  const loadDemandInsights = async () => {
    setLoading(true)
    try {
      const data = await AzureAnalyticsService.getDemandInsights()
      setInsights(data)
    } catch (error) {
      console.error("[v0] Error loading demand insights:", error)
    } finally {
      setLoading(false)
    }
  }

  const getDemandColor = (score: number) => {
    if (score >= 80) return "bg-red-500"
    if (score >= 60) return "bg-orange-500"
    if (score >= 40) return "bg-yellow-500"
    return "bg-green-500"
  }

  const getDemandLabel = (score: number) => {
    if (score >= 80) return "Very High"
    if (score >= 60) return "High"
    if (score >= 40) return "Medium"
    return "Low"
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-gray-200 rounded animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-gray-200 rounded animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Product Demand Analytics</h2>
          <p className="text-muted-foreground">Real-time insights powered by Azure</p>
        </div>
        <Button onClick={loadDemandInsights} variant="outline">
          Refresh Data
        </Button>
      </div>

      <Tabs value={selectedTimeframe} onValueChange={(value: any) => setSelectedTimeframe(value)}>
        <TabsList>
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="week">This Week</TabsTrigger>
          <TabsTrigger value="month">This Month</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTimeframe} className="space-y-6">
          {/* Trending Products */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Trending Products
              </CardTitle>
              <CardDescription>Products with highest demand growth</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {insights?.trendingProducts?.slice(0, 5).map((product: ProductDemandData) => (
                  <div key={product.productId} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold">{product.productName}</h4>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MousePointer className="h-4 w-4" />
                          {product.totalClicks} clicks
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {product.uniqueUsers} users
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          {product.conversionRate}% conversion
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getDemandColor(product.demandScore)}>
                        {getDemandLabel(product.demandScore)}
                      </Badge>
                      {product.trending && (
                        <Badge variant="secondary">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Category Demand */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Category Demand
              </CardTitle>
              <CardDescription>Click distribution across categories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {insights?.categoryDemand?.map((category: any) => (
                  <div key={category.category} className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{category.category}</h4>
                      <p className="text-sm text-muted-foreground">{category.products} products</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{category.totalClicks}</p>
                      <p className="text-sm text-muted-foreground">total clicks</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* High vs Low Demand */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">High Demand Products</CardTitle>
                <CardDescription>Products with strong customer interest</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {insights?.highDemandProducts?.slice(0, 3).map((product: ProductDemandData) => (
                    <div key={product.productId} className="flex justify-between items-center">
                      <span className="font-medium">{product.productName}</span>
                      <Badge className="bg-green-500">Score: {product.demandScore}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Low Demand Products</CardTitle>
                <CardDescription>Products needing attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {insights?.lowDemandProducts?.slice(0, 3).map((product: ProductDemandData) => (
                    <div key={product.productId} className="flex justify-between items-center">
                      <span className="font-medium">{product.productName}</span>
                      <Badge variant="destructive">Score: {product.demandScore}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
