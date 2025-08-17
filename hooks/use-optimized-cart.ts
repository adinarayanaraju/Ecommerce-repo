"use client"

import { useCallback, useMemo, useRef } from "react"
import { useCart } from "@/contexts/cart-context"
import type { Product } from "@/lib/types"

export const useOptimizedCart = () => {
  const { items, addItem, removeItem, updateQuantity, clearCart } = useCart()
  const debounceRef = useRef<NodeJS.Timeout>()

  const cartStats = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const totalSavings = items.reduce((sum, item) => {
      const originalPrice = item.originalPrice || item.price
      return sum + (originalPrice - item.price) * item.quantity
    }, 0)

    return {
      totalItems,
      totalPrice,
      totalSavings,
      isEmpty: items.length === 0,
    }
  }, [items])

  const debouncedUpdateQuantity = useCallback(
    (itemId: string, quantity: number) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }

      debounceRef.current = setTimeout(() => {
        updateQuantity(itemId, quantity)
      }, 300)
    },
    [updateQuantity],
  )

  const optimizedAddToCart = useCallback(
    (product: Product, quantity = 1) => {
      const existingItem = items.find((item) => item.id === product.id)

      if (existingItem) {
        debouncedUpdateQuantity(product.id, existingItem.quantity + quantity)
      } else {
        addItem({ ...product, quantity })
      }
    },
    [items, addItem, debouncedUpdateQuantity],
  )

  const batchAddToCart = useCallback(
    (products: { product: Product; quantity: number }[]) => {
      products.forEach(({ product, quantity }) => {
        optimizedAddToCart(product, quantity)
      })
    },
    [optimizedAddToCart],
  )

  return {
    items,
    cartStats,
    addToCart: optimizedAddToCart,
    batchAddToCart,
    removeItem,
    updateQuantity: debouncedUpdateQuantity,
    clearCart,
  }
}
