"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { OrderStatusBadge } from "./order-status-badge"
import type { Order } from "@/lib/types"
import { formatDistanceToNow } from "date-fns"
import Link from "next/link"

interface OrderCardProps {
  order: Order
}

export function OrderCard({ order }: OrderCardProps) {
  const orderDate = new Date(order.created_at)
  const timeAgo = formatDistanceToNow(orderDate, { addSuffix: true })

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-lg">Order #{order.id}</h3>
            <p className="text-sm text-muted-foreground">Placed {timeAgo}</p>
          </div>
          <OrderStatusBadge status={order.status} showIcon />
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Total Amount:</span>
            <span className="font-medium">${order.total_amount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Shipping Address:</span>
            <span className="text-sm text-right max-w-xs truncate">{order.shipping_address}</span>
          </div>
        </div>

        <div className="flex space-x-2">
          <Link href={`/orders/${order.id}`}>
            <Button variant="outline" size="sm">
              View Details
            </Button>
          </Link>
          {order.status === "delivered" && (
            <Button variant="outline" size="sm">
              Reorder
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
