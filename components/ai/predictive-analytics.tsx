"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { aiService, type PredictiveInsight } from "@/lib/ai-service"
import { TrendingUp, TrendingDown, Minus, Brain, Target, Calendar } from "lucide-react"

interface PredictiveAnalyticsProps {
  className?: string
}

export function PredictiveAnalytics({ className }: PredictiveAnalyticsProps) {
  const [insights, setInsights] = useState<PredictiveInsight[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadInsights()
  }, [])

  const loadInsights = async () => {
    setIsLoading(true)
    try {
      const data = await aiService.getPredictiveInsights()
      setInsights(data)
    } catch (error) {
      console.error("Failed to load predictive insights:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getTrendIcon = (trend: PredictiveInsight["trend"]) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  const getTrendColor = (trend: PredictiveInsight["trend"]) => {
    switch (trend) {
      case "up":
        return "text-green-600 bg-green-50"
      case "down":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const formatValue = (value: number, metric: string) => {
    if (metric.toLowerCase().includes("revenue") || metric.toLowerCase().includes("value")) {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
      }).format(value)
    }
    return new Intl.NumberFormat("en-US").format(value)
  }

  const calculateChange = (current: number, predicted: number) => {
    const change = ((predicted - current) / current) * 100
    return Math.abs(change).toFixed(1)
  }

  if (isLoading) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            Predictive Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-muted h-6 rounded mb-2"></div>
                <div className="bg-muted h-4 rounded w-3/4 mb-2"></div>
                <div className="bg-muted h-2 rounded"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          Predictive Analytics
          <Badge variant="secondary" className="ml-auto">
            AI Powered
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {insights.map((insight, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-medium flex items-center gap-2">
                  <Target className="h-4 w-4 text-muted-foreground" />
                  {insight.metric}
                </h4>
                <Badge variant="outline" className={getTrendColor(insight.trend)}>
                  {getTrendIcon(insight.trend)}
                  {insight.trend}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Current:</span>
                  <div className="font-semibold text-lg">{formatValue(insight.currentValue, insight.metric)}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Predicted:</span>
                  <div className="font-semibold text-lg">{formatValue(insight.predictedValue, insight.metric)}</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Confidence Level</span>
                  <span className="font-medium">{Math.round(insight.confidence * 100)}%</span>
                </div>
                <Progress value={insight.confidence * 100} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Timeframe:</span>
                  <span>{insight.timeframe}</span>
                </div>

                <div className="text-sm">
                  <span className="font-medium text-muted-foreground">Expected Change:</span>
                  <span
                    className={`ml-2 font-semibold ${
                      insight.trend === "up"
                        ? "text-green-600"
                        : insight.trend === "down"
                          ? "text-red-600"
                          : "text-gray-600"
                    }`}
                  >
                    {insight.trend === "up" ? "+" : insight.trend === "down" ? "-" : "±"}
                    {calculateChange(insight.currentValue, insight.predictedValue)}%
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-sm font-medium">Key Factors:</span>
                <div className="flex flex-wrap gap-1">
                  {insight.factors.map((factor, factorIndex) => (
                    <Badge key={factorIndex} variant="outline" className="text-xs">
                      {factor}
                    </Badge>
                  ))}
                </div>
              </div>

              {index < insights.length - 1 && <hr className="border-border" />}
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-muted/30 rounded-lg">
          <div className="flex items-start gap-2">
            <Brain className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <h4 className="font-medium mb-1">AI Insights</h4>
              <p className="text-sm text-muted-foreground">
                These predictions are based on historical data, current trends, and machine learning algorithms. Use
                them as guidance for strategic planning and decision-making.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
