"use client"

import { AdminGuard } from "@/components/admin/admin-guard"
import { AdminHeader } from "@/components/admin/admin-header"
import { StatsCard } from "@/components/admin/stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Package, ShoppingCart, Users, TrendingUp } from "lucide-react"

export default function AdminDashboard() {
  // Mock data - in real app, this would come from API
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      description: "Revenue this month",
      icon: DollarSign,
      trend: { value: 20.1, isPositive: true },
    },
    {
      title: "Total Orders",
      value: "2,350",
      description: "Orders this month",
      icon: ShoppingCart,
      trend: { value: 15.3, isPositive: true },
    },
    {
      title: "Total Products",
      value: "1,234",
      description: "Active products",
      icon: Package,
      trend: { value: 5.2, isPositive: true },
    },
    {
      title: "Total Users",
      value: "8,429",
      description: "Registered users",
      icon: Users,
      trend: { value: 12.5, isPositive: true },
    },
  ]

  const recentOrders = [
    { id: "ORD-001", customer: "John Doe", amount: "$299.99", status: "completed" },
    { id: "ORD-002", customer: "Jane Smith", amount: "$149.99", status: "processing" },
    { id: "ORD-003", customer: "Bob Johnson", amount: "$89.99", status: "shipped" },
    { id: "ORD-004", customer: "Alice Brown", amount: "$199.99", status: "pending" },
  ]

  return (
    <AdminGuard>
      <div className="min-h-screen bg-background">
        <AdminHeader />

        <main className="md:pl-64">
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome to your admin dashboard. Here's what's happening with your store today.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <StatsCard key={index} {...stat} />
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{order.id}</p>
                          <p className="text-sm text-muted-foreground">{order.customer}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{order.amount}</p>
                          <p
                            className={`text-xs capitalize ${
                              order.status === "completed"
                                ? "text-green-600"
                                : order.status === "processing"
                                  ? "text-blue-600"
                                  : order.status === "shipped"
                                    ? "text-purple-600"
                                    : "text-yellow-600"
                            }`}
                          >
                            {order.status}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <Package className="h-5 w-5 text-primary" />
                        <span>Add New Product</span>
                      </div>
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <ShoppingCart className="h-5 w-5 text-primary" />
                        <span>Process Orders</span>
                      </div>
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <Users className="h-5 w-5 text-primary" />
                        <span>Manage Users</span>
                      </div>
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </AdminGuard>
  )
}
