"use client"

import { Minus, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { CartItem, Product } from "@/lib/types"
import { useCart } from "@/contexts/cart-context"

interface CartItemProps {
  item: CartItem
  product: Product
  compact?: boolean
}

export function CartItemComponent({ item, product, compact = false }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart()

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(item.product_id)
    } else {
      updateQuantity(item.product_id, newQuantity)
    }
  }

  if (compact) {
    return (
      <div className="flex items-center space-x-3 py-2">
        <img src={product.image || "/placeholder.svg"} alt={product.name} className="h-12 w-12 rounded object-cover" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{product.name}</p>
          <p className="text-sm text-muted-foreground">
            ${product.price.toFixed(2)} × {item.quantity}
          </p>
        </div>
        <p className="text-sm font-medium">${(product.price * item.quantity).toFixed(2)}</p>
      </div>
    )
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start space-x-4">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="h-20 w-20 rounded object-cover"
          />

          <div className="flex-1 space-y-2">
            <h3 className="font-semibold">{product.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
            <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
          </div>

          <div className="flex flex-col items-end space-y-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeFromCart(item.product_id)}
              className="h-8 w-8 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleQuantityChange(item.quantity - 1)}
                className="h-8 w-8"
              >
                <Minus className="h-3 w-3" />
              </Button>

              <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>

              <Button
                variant="outline"
                size="icon"
                onClick={() => handleQuantityChange(item.quantity + 1)}
                className="h-8 w-8"
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>

            <p className="text-sm font-medium">Total: ${(product.price * item.quantity).toFixed(2)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
