"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import type { CartItem, Product } from "@/lib/types"
import {
  getCartItems,
  addToCart as addToCartService,
  removeFromCart,
  updateCartQuantity,
  clearCart,
} from "@/lib/data-service"
import { getProductById } from "@/lib/data-service"

interface CartContextType {
  items: CartItem[]
  products: Product[]
  totalItems: number
  totalPrice: number
  addToCart: (productId: string, quantity?: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  refreshCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [products, setProducts] = useState<Product[]>([])

  const refreshCart = async () => {
    const cartItems = getCartItems()
    setItems(cartItems)

    // Fetch product details for cart items
    const productPromises = cartItems.map((item) => getProductById(item.product_id))
    const productResults = await Promise.all(productPromises)
    const validProducts = productResults.filter((p): p is Product => p !== null)
    setProducts(validProducts)
  }

  useEffect(() => {
    refreshCart()
  }, [])

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.product_id)
    return sum + (product ? product.price * item.quantity : 0)
  }, 0)

  const handleAddToCart = (productId: string, quantity = 1) => {
    addToCartService(productId, quantity)
    refreshCart()
  }

  const handleRemoveFromCart = (productId: string) => {
    removeFromCart(productId)
    refreshCart()
  }

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    updateCartQuantity(productId, quantity)
    refreshCart()
  }

  const handleClearCart = () => {
    clearCart()
    refreshCart()
  }

  return (
    <CartContext.Provider
      value={{
        items,
        products,
        totalItems,
        totalPrice,
        addToCart: handleAddToCart,
        removeFromCart: handleRemoveFromCart,
        updateQuantity: handleUpdateQuantity,
        clearCart: handleClearCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
