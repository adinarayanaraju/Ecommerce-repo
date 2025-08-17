"use client"

import { AdminGuard } from "@/components/admin/admin-guard"
import { AdminHeader } from "@/components/admin/admin-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatsCard } from "@/components/admin/stats-card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { XAxis, YAxis, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { DollarSign, ShoppingCart, Users, TrendingUp } from "lucide-react"

export default function AdminAnalyticsPage() {
  const revenueData = [
    { month: "Jan", revenue: 12000, orders: 120 },
    { month: "Feb", revenue: 15000, orders: 150 },
    { month: "Mar", revenue: 18000, orders: 180 },
    { month: "Apr", revenue: 22000, orders: 220 },
    { month: "May", revenue: 25000, orders: 250 },
    { month: "Jun", revenue: 28000, orders: 280 },
  ]

  const categoryData = [
    { name: "Electronics", value: 35, color: "#0088FE" },
    { name: "Clothing", value: 25, color: "#00C49F" },
    { name: "Books", value: 20, color: "#FFBB28" },
    { name: "Home & Garden", value: 15, color: "#FF8042" },
    { name: "Sports", value: 5, color: "#8884D8" },
  ]

  const topProducts = [
    { name: "Wireless Headphones", sales: 245, revenue: 12250 },
    { name: "Smart Watch", sales: 189, revenue: 37800 },
    { name: "Laptop Stand", sales: 156, revenue: 7800 },
    { name: "Coffee Maker", sales: 134, revenue: 13400 },
    { name: "Desk Lamp", sales: 98, revenue: 2940 },
  ]

  return (
    <AdminGuard>
      <div className="min-h-screen bg-background">
        <AdminHeader />

        <main className="md:pl-64">
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold">Analytics</h1>
              <p className="text-muted-foreground">Detailed insights and performance metrics</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Total Revenue"
                value="$45,231.89"
                description="Revenue this month"
                icon={DollarSign}
                trend={{ value: 20.1, isPositive: true }}
              />
              <StatsCard
                title="Total Orders"
                value="2,350"
                description="Orders this month"
                icon={ShoppingCart}
                trend={{ value: 15.3, isPositive: true }}
              />
              <StatsCard
                title="Active Users"
                value="8,429"
                description="Monthly active users"
                icon={Users}
                trend={{ value: 12.5, isPositive: true }}
              />
              <StatsCard
                title="Conversion Rate"
                value="3.2%"
                description="Visitor to customer"
                icon={TrendingUp}
                trend={{ value: -2.1, isPositive: false }}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      revenue: { label: "Revenue", color: "hsl(var(--chart-1))" },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={revenueData}>
                        <XAxis dataKey="month" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="revenue" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Category Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Sales by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      value: { label: "Percentage", color: "hsl(var(--chart-1))" },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}%`}
                        >
                          {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>

            {/* Top Products */}
            <Card>
              <CardHeader>
                <CardTitle>Top Selling Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topProducts.map((product, index) => (
                    <div key={product.name} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium">#{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">{product.sales} units sold</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${product.revenue.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Revenue</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </AdminGuard>
  )
}
