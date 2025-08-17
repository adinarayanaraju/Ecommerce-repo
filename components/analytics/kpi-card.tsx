"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { KPIMetric } from "@/lib/analytics-service"
import { DollarSign, ShoppingCart, Target, TrendingUp, TrendingDown, Minus, type LucideIcon } from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  DollarSign,
  ShoppingCart,
  Target,
  TrendingUp,
}

interface KPICardProps {
  metric: KPIMetric
  className?: string
}

export function KPICard({ metric, className }: KPICardProps) {
  const Icon = iconMap[metric.icon] || TrendingUp

  const formatValue = (value: number, format: KPIMetric["format"]) => {
    switch (format) {
      case "currency":
        return new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          minimumFractionDigits: 0,
        }).format(value)
      case "percentage":
        return `${value}%`
      case "number":
        return new Intl.NumberFormat("en-US").format(value)
      default:
        return value.toString()
    }
  }

  const getChangeIcon = () => {
    switch (metric.changeType) {
      case "increase":
        return <TrendingUp className="h-3 w-3" />
      case "decrease":
        return <TrendingDown className="h-3 w-3" />
      default:
        return <Minus className="h-3 w-3" />
    }
  }

  const getChangeColor = () => {
    switch (metric.changeType) {
      case "increase":
        return "text-green-600 bg-green-50"
      case "decrease":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{metric.name}</CardTitle>
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="h-4 w-4 text-primary" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="text-2xl font-bold">{formatValue(metric.value, metric.format)}</div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={`text-xs ${getChangeColor()}`}>
              {getChangeIcon()}
              {Math.abs(metric.change)}%
            </Badge>
            <span className="text-xs text-muted-foreground">vs previous period</span>
          </div>
          <p className="text-xs text-muted-foreground">{metric.description}</p>
        </div>
      </CardContent>
    </Card>
  )
}
