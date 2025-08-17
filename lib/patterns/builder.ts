import type { Order, OrderItem, Address, Product } from "./types" // Assuming these types are declared in a separate file

export class OrderBuilder {
  private order: Partial<Order> = {}

  setUserId(userId: string): OrderBuilder {
    this.order.userId = userId
    return this
  }

  setItems(items: OrderItem[]): OrderBuilder {
    this.order.items = items
    return this
  }

  setShippingAddress(address: Address): OrderBuilder {
    this.order.shippingAddress = address
    return this
  }

  setBillingAddress(address: Address): OrderBuilder {
    this.order.billingAddress = address
    return this
  }

  setPaymentMethod(method: string): OrderBuilder {
    this.order.paymentMethod = method
    return this
  }

  setDiscountCode(code: string): OrderBuilder {
    this.order.discountCode = code
    return this
  }

  calculateTotals(): OrderBuilder {
    if (!this.order.items) return this

    const subtotal = this.order.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const tax = subtotal * 0.18 // 18% tax
    const shipping = subtotal > 50 ? 0 : 5.99 // Free shipping over $50

    this.order.subtotal = subtotal
    this.order.tax = tax
    this.order.shipping = shipping
    this.order.total = subtotal + tax + shipping

    return this
  }

  build(): Order {
    if (!this.order.userId || !this.order.items || !this.order.shippingAddress) {
      throw new Error("Missing required order fields")
    }

    return {
      id: `order_${Date.now()}`,
      status: "pending",
      createdAt: new Date(),
      updatedAt: new Date(),
      ...this.order,
    } as Order
  }
}

export class ProductBuilder {
  private product: Partial<Product> = {}

  setName(name: string): ProductBuilder {
    this.product.name = name
    return this
  }

  setDescription(description: string): ProductBuilder {
    this.product.description = description
    return this
  }

  setPrice(price: number): ProductBuilder {
    this.product.price = price
    return this
  }

  setCategory(category: string): ProductBuilder {
    this.product.category = category
    return this
  }

  setImages(images: string[]): ProductBuilder {
    this.product.images = images
    return this
  }

  setStock(stock: number): ProductBuilder {
    this.product.stock = stock
    return this
  }

  setRating(rating: number): ProductBuilder {
    this.product.rating = Math.max(0, Math.min(5, rating)) // Ensure rating is between 0-5
    return this
  }

  setTags(tags: string[]): ProductBuilder {
    this.product.tags = tags
    return this
  }

  build(): Product {
    if (!this.product.name || !this.product.price || !this.product.category) {
      throw new Error("Missing required product fields")
    }

    return {
      id: `prod_${Date.now()}`,
      status: "pending",
      createdAt: new Date(),
      updatedAt: new Date(),
      rating: 0,
      reviews: 0,
      stock: 0,
      images: [],
      tags: [],
      ...this.product,
    } as Product
  }
}
