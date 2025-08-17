import { Badge } from "@/components/ui/badge"
import { Package, Truck, CheckCircle, Clock, XCircle } from "lucide-react"
import type { Order } from "@/lib/types"

interface OrderStatusBadgeProps {
  status: Order["status"]
  showIcon?: boolean
}

export function OrderStatusBadge({ status, showIcon = false }: OrderStatusBadgeProps) {
  const statusConfig = {
    pending: {
      label: "Pending",
      variant: "secondary" as const,
      icon: Clock,
    },
    processing: {
      label: "Processing",
      variant: "default" as const,
      icon: Package,
    },
    shipped: {
      label: "Shipped",
      variant: "default" as const,
      icon: Truck,
    },
    delivered: {
      label: "Delivered",
      variant: "default" as const,
      icon: CheckCircle,
    },
    cancelled: {
      label: "Cancelled",
      variant: "destructive" as const,
      icon: XCircle,
    },
  }

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Badge variant={config.variant} className="flex items-center space-x-1">
      {showIcon && <Icon className="h-3 w-3" />}
      <span>{config.label}</span>
    </Badge>
  )
}
