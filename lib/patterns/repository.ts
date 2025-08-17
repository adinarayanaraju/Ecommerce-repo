import { type Product, mockProducts, type Order, mockOrders } from "./data" // Assuming these are declared in another file

export interface IRepository<T> {
  findById(id: string): Promise<T | null>
  findAll(): Promise<T[]>
  create(entity: Omit<T, "id">): Promise<T>
  update(id: string, entity: Partial<T>): Promise<T>
  delete(id: string): Promise<boolean>
}

export class ProductRepository implements IRepository<Product> {
  private products: Product[] = mockProducts

  async findById(id: string): Promise<Product | null> {
    return this.products.find((p) => p.id === id) || null
  }

  async findAll(): Promise<Product[]> {
    return [...this.products]
  }

  async findByCategory(category: string): Promise<Product[]> {
    return this.products.filter((p) => p.category === category)
  }

  async create(productData: Omit<Product, "id">): Promise<Product> {
    const product: Product = {
      id: `prod_${Date.now()}`,
      ...productData,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.products.push(product)
    return product
  }

  async update(id: string, updates: Partial<Product>): Promise<Product> {
    const index = this.products.findIndex((p) => p.id === id)
    if (index === -1) throw new Error("Product not found")

    this.products[index] = { ...this.products[index], ...updates, updatedAt: new Date() }
    return this.products[index]
  }

  async delete(id: string): Promise<boolean> {
    const index = this.products.findIndex((p) => p.id === id)
    if (index === -1) return false

    this.products.splice(index, 1)
    return true
  }
}

export class OrderRepository implements IRepository<Order> {
  private orders: Order[] = mockOrders

  async findById(id: string): Promise<Order | null> {
    return this.orders.find((o) => o.id === id) || null
  }

  async findAll(): Promise<Order[]> {
    return [...this.orders]
  }

  async findByUserId(userId: string): Promise<Order[]> {
    return this.orders.filter((o) => o.userId === userId)
  }

  async create(orderData: Omit<Order, "id">): Promise<Order> {
    const order: Order = {
      id: `order_${Date.now()}`,
      ...orderData,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.orders.push(order)
    return order
  }

  async update(id: string, updates: Partial<Order>): Promise<Order> {
    const index = this.orders.findIndex((o) => o.id === id)
    if (index === -1) throw new Error("Order not found")

    this.orders[index] = { ...this.orders[index], ...updates, updatedAt: new Date() }
    return this.orders[index]
  }

  async delete(id: string): Promise<boolean> {
    const index = this.orders.findIndex((o) => o.id === id)
    if (index === -1) return false

    this.orders.splice(index, 1)
    return true
  }
}
