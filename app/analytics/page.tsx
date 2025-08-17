"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { KPICard } from "@/components/analytics/kpi-card"
import { InteractiveChart } from "@/components/analytics/interactive-chart"
import { PredictiveAnalyticsCard } from "@/components/analytics/predictive-analytics"
import { analyticsService, type KPIMetric, type ChartData, type PredictiveAnalytics } from "@/lib/analytics-service"
import { Download, RefreshCw, Calendar, Filter, BarChart3, TrendingUp, Brain, Share } from "lucide-react"

export default function AnalyticsPage() {
  const [kpiMetrics, setKpiMetrics] = useState<KPIMetric[]>([])
  const [charts, setCharts] = useState<ChartData[]>([])
  const [predictions, setPredictions] = useState<PredictiveAnalytics[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  useEffect(() => {
    loadAnalyticsData()

    // Set up real-time updates
    const unsubscribe = analyticsService.subscribeToRealTimeUpdates((data) => {
      if (data.type === "metric_update") {
        setLastUpdated(new Date())
        // Update specific metrics based on real-time data
        setKpiMetrics((prev) =>
          prev.map((metric) => {
            if (metric.id === "revenue") {
              return { ...metric, value: data.data.revenue }
            }
            if (metric.id === "orders") {
              return { ...metric, value: data.data.orders }
            }
            return metric
          }),
        )
      }
    })

    return unsubscribe
  }, [])

  const loadAnalyticsData = async () => {
    setIsLoading(true)
    try {
      const [metricsData, predictionsData] = await Promise.all([
        analyticsService.getKPIMetrics(),
        analyticsService.getPredictiveAnalytics(),
      ])

      const chartsData = await Promise.all([
        analyticsService.getChartData("revenue-trend"),
        analyticsService.getChartData("product-performance"),
        analyticsService.getChartData("customer-segments"),
        analyticsService.getChartData("traffic-sources"),
      ])

      setKpiMetrics(metricsData)
      setCharts(chartsData)
      setPredictions(predictionsData)
    } catch (error) {
      console.error("Failed to load analytics data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRefresh = () => {
    loadAnalyticsData()
  }

  const handleExport = async () => {
    const report = await analyticsService.generateReport({
      start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
      end: new Date(),
    })

    // Create and download report
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `analytics-report-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (isLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Advanced Analytics</h1>
          <p className="text-muted-foreground">Comprehensive business intelligence and insights</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-xs">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </Badge>
          <Button variant="outline" size="sm" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Date Range
          </Button>
          <Button size="sm" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Metrics */}
      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          Key Performance Indicators
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiMetrics.map((metric) => (
            <KPICard key={metric.id} metric={metric} />
          ))}
        </div>
      </div>

      {/* Charts */}
      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Interactive Charts
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {charts.map((chart) => (
            <InteractiveChart key={chart.id} chartData={chart} />
          ))}
        </div>
      </div>

      {/* Predictive Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PredictiveAnalyticsCard predictions={predictions} />

        {/* Insights & Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Brain className="h-5 w-5 text-accent" />
              </div>
              AI Insights & Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Key Insights</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2" />
                    Revenue growth of 13.6% indicates strong business performance
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2" />
                    Wireless Headphones show highest sales velocity
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2" />
                    Customer retention rate is above industry average
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium mb-2">Recommendations</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                    Increase inventory for top-performing products
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2" />
                    Implement targeted marketing for new customer segments
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2" />
                    Optimize pricing strategy based on demand patterns
                  </li>
                </ul>
              </div>

              <Button variant="outline" className="w-full bg-transparent">
                <Share className="h-4 w-4 mr-2" />
                Share Insights
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
