export interface KPIMetric {
  id: string
  name: string
  value: number
  previousValue: number
  change: number
  changeType: "increase" | "decrease" | "neutral"
  format: "currency" | "percentage" | "number"
  icon: string
  description: string
}

export interface ChartData {
  id: string
  name: string
  type: "line" | "bar" | "pie" | "area" | "donut"
  data: any[]
  xAxis?: string
  yAxis?: string
  categories?: string[]
}

export interface AnalyticsReport {
  id: string
  name: string
  description: string
  dateRange: { start: Date; end: Date }
  metrics: KPIMetric[]
  charts: ChartData[]
  insights: string[]
  recommendations: string[]
  createdAt: Date
  updatedAt: Date
}

export interface PredictiveAnalytics {
  metric: string
  currentValue: number
  predictedValue: number
  confidence: number
  trend: "upward" | "downward" | "stable"
  factors: string[]
  timeframe: string
}

class AnalyticsService {
  // KPI Metrics
  async getKPIMetrics(): Promise<KPIMetric[]> {
    // Mock data - replace with actual API calls
    return [
      {
        id: "revenue",
        name: "Total Revenue",
        value: 125000,
        previousValue: 110000,
        change: 13.6,
        changeType: "increase",
        format: "currency",
        icon: "DollarSign",
        description: "Total revenue for the current period",
      },
      {
        id: "orders",
        name: "Total Orders",
        value: 1250,
        previousValue: 1100,
        change: 13.6,
        changeType: "increase",
        format: "number",
        icon: "ShoppingCart",
        description: "Number of orders placed",
      },
      {
        id: "conversion",
        name: "Conversion Rate",
        value: 3.2,
        previousValue: 2.8,
        change: 14.3,
        changeType: "increase",
        format: "percentage",
        icon: "Target",
        description: "Percentage of visitors who make a purchase",
      },
      {
        id: "aov",
        name: "Average Order Value",
        value: 100,
        previousValue: 95,
        change: 5.3,
        changeType: "increase",
        format: "currency",
        icon: "TrendingUp",
        description: "Average value per order",
      },
    ]
  }

  // Chart Data
  async getChartData(chartId: string): Promise<ChartData> {
    const charts: Record<string, ChartData> = {
      "revenue-trend": {
        id: "revenue-trend",
        name: "Revenue Trend",
        type: "line",
        data: [
          { month: "Jan", revenue: 85000, orders: 850 },
          { month: "Feb", revenue: 92000, orders: 920 },
          { month: "Mar", revenue: 98000, orders: 980 },
          { month: "Apr", revenue: 105000, orders: 1050 },
          { month: "May", revenue: 110000, orders: 1100 },
          { month: "Jun", revenue: 125000, orders: 1250 },
        ],
        xAxis: "month",
        yAxis: "revenue",
      },
      "product-performance": {
        id: "product-performance",
        name: "Top Products",
        type: "bar",
        data: [
          { product: "Wireless Headphones", sales: 450, revenue: 22500 },
          { product: "Smart Watch", sales: 320, revenue: 19200 },
          { product: "Laptop Stand", sales: 280, revenue: 8400 },
          { product: "USB Cable", sales: 520, revenue: 5200 },
          { product: "Phone Case", sales: 380, revenue: 7600 },
        ],
        xAxis: "product",
        yAxis: "sales",
      },
      "customer-segments": {
        id: "customer-segments",
        name: "Customer Segments",
        type: "pie",
        data: [
          { segment: "New Customers", value: 35, count: 437 },
          { segment: "Returning Customers", value: 45, count: 562 },
          { segment: "VIP Customers", value: 20, count: 251 },
        ],
      },
      "traffic-sources": {
        id: "traffic-sources",
        name: "Traffic Sources",
        type: "donut",
        data: [
          { source: "Organic Search", value: 40, visitors: 4800 },
          { source: "Direct", value: 25, visitors: 3000 },
          { source: "Social Media", value: 20, visitors: 2400 },
          { source: "Email", value: 10, visitors: 1200 },
          { source: "Paid Ads", value: 5, visitors: 600 },
        ],
      },
    }

    return charts[chartId] || charts["revenue-trend"]
  }

  // Predictive Analytics
  async getPredictiveAnalytics(): Promise<PredictiveAnalytics[]> {
    return [
      {
        metric: "Monthly Revenue",
        currentValue: 125000,
        predictedValue: 142000,
        confidence: 85,
        trend: "upward",
        factors: ["Seasonal trends", "Marketing campaigns", "Product launches"],
        timeframe: "Next 30 days",
      },
      {
        metric: "Customer Acquisition",
        currentValue: 150,
        predictedValue: 180,
        confidence: 78,
        trend: "upward",
        factors: ["SEO improvements", "Social media growth", "Referral program"],
        timeframe: "Next 30 days",
      },
      {
        metric: "Inventory Turnover",
        currentValue: 2.5,
        predictedValue: 2.8,
        confidence: 92,
        trend: "upward",
        factors: ["Demand patterns", "Supply chain optimization", "Seasonal factors"],
        timeframe: "Next quarter",
      },
    ]
  }

  // Generate Reports
  async generateReport(dateRange: { start: Date; end: Date }): Promise<AnalyticsReport> {
    const metrics = await this.getKPIMetrics()
    const charts = await Promise.all([
      this.getChartData("revenue-trend"),
      this.getChartData("product-performance"),
      this.getChartData("customer-segments"),
      this.getChartData("traffic-sources"),
    ])

    return {
      id: `report-${Date.now()}`,
      name: `Analytics Report - ${dateRange.start.toLocaleDateString()} to ${dateRange.end.toLocaleDateString()}`,
      description: "Comprehensive business analytics report",
      dateRange,
      metrics,
      charts,
      insights: [
        "Revenue growth of 13.6% compared to previous period",
        "Wireless Headphones are the top-performing product",
        "Returning customers represent 45% of the customer base",
        "Organic search drives 40% of website traffic",
      ],
      recommendations: [
        "Increase inventory for Wireless Headphones due to high demand",
        "Implement retention strategies for new customers",
        "Optimize SEO to maintain organic search traffic",
        "Consider expanding social media marketing efforts",
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  }

  // Real-time data updates
  subscribeToRealTimeUpdates(callback: (data: any) => void) {
    // Mock real-time updates
    const interval = setInterval(() => {
      const randomMetric = Math.random()
      callback({
        type: "metric_update",
        data: {
          revenue: 125000 + Math.floor(Math.random() * 1000),
          orders: 1250 + Math.floor(Math.random() * 10),
          timestamp: new Date(),
        },
      })
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }
}

export const analyticsService = new AnalyticsService()
