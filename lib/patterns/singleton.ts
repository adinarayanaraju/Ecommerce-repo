import { ProductRepository } from "./ProductRepository"
import { OrderRepository } from "./OrderRepository"
import { OrderEventManager } from "./OrderEventManager"
import { PricingCalculator } from "./PricingCalculator"
import { RegularPricingStrategy } from "./RegularPricingStrategy"
import { EmailNotificationObserver } from "./EmailNotificationObserver"
import { InventoryObserver } from "./InventoryObserver"
import { AnalyticsObserver } from "./AnalyticsObserver"

export class ServiceManager {
  private static instance: ServiceManager
  private productRepository: ProductRepository
  private orderRepository: OrderRepository
  private orderEventManager: OrderEventManager
  private pricingCalculator: PricingCalculator

  private constructor() {
    this.productRepository = new ProductRepository()
    this.orderRepository = new OrderRepository()
    this.orderEventManager = new OrderEventManager()
    this.pricingCalculator = new PricingCalculator(new RegularPricingStrategy())

    // Setup observers
    this.orderEventManager.addObserver(new EmailNotificationObserver())
    this.orderEventManager.addObserver(new InventoryObserver())
    this.orderEventManager.addObserver(new AnalyticsObserver())
  }

  static getInstance(): ServiceManager {
    if (!ServiceManager.instance) {
      ServiceManager.instance = new ServiceManager()
    }
    return ServiceManager.instance
  }

  getProductRepository(): ProductRepository {
    return this.productRepository
  }

  getOrderRepository(): OrderRepository {
    return this.orderRepository
  }

  getOrderEventManager(): OrderEventManager {
    return this.orderEventManager
  }

  getPricingCalculator(): PricingCalculator {
    return this.pricingCalculator
  }
}

export class ConfigurationManager {
  private static instance: ConfigurationManager
  private config: Map<string, any> = new Map()

  private constructor() {
    // Initialize default configuration
    this.config.set("payment_gateways", ["stripe", "razorpay", "paypal"])
    this.config.set("default_currency", "USD")
    this.config.set("tax_rate", 0.18)
    this.config.set("shipping_rate", 5.99)
    this.config.set("free_shipping_threshold", 50)
  }

  static getInstance(): ConfigurationManager {
    if (!ConfigurationManager.instance) {
      ConfigurationManager.instance = new ConfigurationManager()
    }
    return ConfigurationManager.instance
  }

  get(key: string): any {
    return this.config.get(key)
  }

  set(key: string, value: any): void {
    this.config.set(key, value)
  }
}
