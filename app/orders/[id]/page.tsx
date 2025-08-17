"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { OrderStatusBadge } from "@/components/orders/order-status-badge"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { getOrderById, getOrderItems, getProductById } from "@/lib/data-service"
import type { Order, OrderItem, Product } from "@/lib/types"
import { ArrowLeft, Package, Truck, MapPin, Calendar } from "lucide-react"
import Link from "next/link"
import { Loader2 } from "lucide-react"
import { format } from "date-fns"

interface OrderDetailsPageProps {
  params: { id: string }
}

export default function OrderDetailsPage({ params }: OrderDetailsPageProps) {
  const [order, setOrder] = useState<Order | null>(null)
  const [orderItems, setOrderItems] = useState<OrderItem[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const orderData = await getOrderById(params.id)
        if (!orderData) {
          setLoading(false)
          return
        }

        setOrder(orderData)

        const items = await getOrderItems(params.id)
        setOrderItems(items)

        // Fetch product details for each order item
        const productPromises = items.map((item) => getProductById(item.product_id))
        const productResults = await Promise.all(productPromises)
        const validProducts = productResults.filter((p): p is Product => p !== null)
        setProducts(validProducts)
      } catch (error) {
        console.error("Failed to fetch order details:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrderDetails()
  }, [params.id])

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background">
          <div className="container py-8">
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  if (!order) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background">
          <div className="container py-8">
            <div className="text-center py-12">
              <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Order not found</h2>
              <p className="text-muted-foreground mb-6">
                The order you're looking for doesn't exist or you don't have permission to view it.
              </p>
              <Link href="/orders">
                <Button>Back to Orders</Button>
              </Link>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <div className="container py-8">
          <div className="flex items-center space-x-4 mb-8">
            <Link href="/orders">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-3xl font-bold">Order Details</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Items */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Order #{order.id}</span>
                    <OrderStatusBadge status={order.status} showIcon />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {orderItems.map((item) => {
                    const product = products.find((p) => p.id === item.product_id)
                    if (!product) return null

                    return (
                      <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="h-16 w-16 rounded object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold">{product.name}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                          <div className="flex items-center space-x-4 mt-2">
                            <span className="text-sm">Qty: {item.quantity}</span>
                            <span className="text-sm">Price: ${item.price.toFixed(2)}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </div>

            {/* Order Summary & Details */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>${(order.total_amount / 1.08).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span className="text-green-600">Free</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax</span>
                      <span>${(order.total_amount - order.total_amount / 1.08).toFixed(2)}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span className="text-primary">${order.total_amount.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Order Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">Order Date</p>
                      <p className="text-sm text-muted-foreground">{format(new Date(order.created_at), "PPP")}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">Shipping Address</p>
                      <p className="text-sm text-muted-foreground">{order.shipping_address}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Truck className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">Status</p>
                      <div className="mt-1">
                        <OrderStatusBadge status={order.status} showIcon />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {order.status === "delivered" && <Button className="w-full">Reorder Items</Button>}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
