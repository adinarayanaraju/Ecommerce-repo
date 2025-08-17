"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { PredictiveAnalytics } from "@/lib/analytics-service"
import { TrendingUp, TrendingDown, Minus, Brain } from "lucide-react"

interface PredictiveAnalyticsProps {
  predictions: PredictiveAnalytics[]
  className?: string
}

export function PredictiveAnalyticsCard({ predictions, className }: PredictiveAnalyticsProps) {
  const getTrendIcon = (trend: PredictiveAnalytics["trend"]) => {
    switch (trend) {
      case "upward":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "downward":
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  const getTrendColor = (trend: PredictiveAnalytics["trend"]) => {
    switch (trend) {
      case "upward":
        return "text-green-600 bg-green-50"
      case "downward":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const formatValue = (value: number, metric: string) => {
    if (metric.toLowerCase().includes("revenue")) {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
      }).format(value)
    }
    return new Intl.NumberFormat("en-US").format(value)
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="p-2 bg-secondary/10 rounded-lg">
            <Brain className="h-5 w-5 text-secondary" />
          </div>
          Predictive Analytics
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {predictions.map((prediction, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">{prediction.metric}</h4>
                <Badge variant="outline" className={getTrendColor(prediction.trend)}>
                  {getTrendIcon(prediction.trend)}
                  {prediction.trend}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Current:</span>
                  <div className="font-semibold">{formatValue(prediction.currentValue, prediction.metric)}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Predicted:</span>
                  <div className="font-semibold">{formatValue(prediction.predictedValue, prediction.metric)}</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Confidence</span>
                  <span className="font-medium">{prediction.confidence}%</span>
                </div>
                <Progress value={prediction.confidence} className="h-2" />
              </div>

              <div className="space-y-2">
                <span className="text-sm font-medium">Key Factors:</span>
                <div className="flex flex-wrap gap-1">
                  {prediction.factors.map((factor, factorIndex) => (
                    <Badge key={factorIndex} variant="outline" className="text-xs">
                      {factor}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="text-xs text-muted-foreground">Timeframe: {prediction.timeframe}</div>

              {index < predictions.length - 1 && <hr className="border-border" />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
