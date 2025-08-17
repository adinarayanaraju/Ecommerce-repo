// Data service layer - replace with real database calls when connected

import type { Product, Category, User, CartItem, Order, OrderItem } from "./types"
import { mockProducts, mockCategories, mockUser } from "./mock-data"

// Product operations
export async function getProducts(): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 100))
  return mockProducts
}

export async function getProductById(id: string): Promise<Product | null> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  return mockProducts.find((p) => p.id === id) || null
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  return mockProducts.filter((p) => p.category === category)
}

export async function searchProducts(query: string): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  return mockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase()),
  )
}

// Category operations
export async function getCategories(): Promise<Category[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  return mockCategories
}

// User operations
export async function getCurrentUser(): Promise<User | null> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  // Return null if not authenticated, mockUser for demo
  return mockUser
}

// Cart operations (using localStorage for now)
export function getCartItems(): CartItem[] {
  if (typeof window === "undefined") return []
  const items = localStorage.getItem("cart")
  return items ? JSON.parse(items) : []
}

export function addToCart(productId: string, quantity = 1): void {
  if (typeof window === "undefined") return

  const items = getCartItems()
  const existingItem = items.find((item) => item.product_id === productId)

  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    items.push({
      id: Date.now().toString(),
      user_id: "1",
      product_id: productId,
      quantity,
      created_at: new Date().toISOString(),
    })
  }

  localStorage.setItem("cart", JSON.stringify(items))
}

export function removeFromCart(productId: string): void {
  if (typeof window === "undefined") return

  const items = getCartItems().filter((item) => item.product_id !== productId)
  localStorage.setItem("cart", JSON.stringify(items))
}

export function updateCartQuantity(productId: string, quantity: number): void {
  if (typeof window === "undefined") return

  const items = getCartItems()
  const item = items.find((item) => item.product_id === productId)

  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      item.quantity = quantity
      localStorage.setItem("cart", JSON.stringify(items))
    }
  }
}

export function clearCart(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem("cart")
}

// Order operations
export async function getUserOrders(userId: string): Promise<Order[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  // Mock orders data - in real app, this would fetch from database
  const mockOrders: Order[] = [
    {
      id: "order-1",
      user_id: userId,
      total_amount: 249.98,
      status: "delivered",
      shipping_address: "123 Main St, New York, NY 10001",
      created_at: "2024-01-15T10:30:00Z",
      updated_at: "2024-01-18T14:20:00Z",
    },
    {
      id: "order-2",
      user_id: userId,
      total_amount: 89.99,
      status: "shipped",
      shipping_address: "123 Main St, New York, NY 10001",
      created_at: "2024-01-20T09:15:00Z",
      updated_at: "2024-01-21T16:45:00Z",
    },
    {
      id: "order-3",
      user_id: userId,
      total_amount: 159.97,
      status: "processing",
      shipping_address: "123 Main St, New York, NY 10001",
      created_at: "2024-01-22T14:20:00Z",
      updated_at: "2024-01-22T14:20:00Z",
    },
  ]

  return mockOrders.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
}

export async function getOrderById(orderId: string): Promise<Order | null> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const orders = await getUserOrders("1") // Mock user ID
  return orders.find((order) => order.id === orderId) || null
}

export async function getOrderItems(orderId: string): Promise<OrderItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  // Mock order items - in real app, this would fetch from database
  const mockOrderItems: Record<string, OrderItem[]> = {
    "order-1": [
      {
        id: "item-1",
        order_id: "order-1",
        product_id: "1",
        quantity: 1,
        price: 199.99,
      },
      {
        id: "item-2",
        order_id: "order-1",
        product_id: "3",
        quantity: 1,
        price: 29.99,
      },
    ],
    "order-2": [
      {
        id: "item-3",
        order_id: "order-2",
        product_id: "5",
        quantity: 2,
        price: 39.99,
      },
    ],
    "order-3": [
      {
        id: "item-4",
        order_id: "order-3",
        product_id: "2",
        quantity: 1,
        price: 299.99,
      },
      {
        id: "item-5",
        order_id: "order-3",
        product_id: "4",
        quantity: 1,
        price: 49.99,
      },
    ],
  }

  return mockOrderItems[orderId] || []
}

export async function createOrder(
  userId: string,
  items: CartItem[],
  totalAmount: number,
  shippingAddress: string,
): Promise<Order> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  // Mock order creation - in real app, this would create in database
  const newOrder: Order = {
    id: `order-${Date.now()}`,
    user_id: userId,
    total_amount: totalAmount,
    status: "pending",
    shipping_address: shippingAddress,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return newOrder
}
