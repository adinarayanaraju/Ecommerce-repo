export interface PricingStrategy {
  calculatePrice(basePrice: number, context: PricingContext): number
  getDiscountInfo(): string
}

export interface PricingContext {
  quantity: number
  userType: "regular" | "premium" | "vip"
  seasonalSale?: boolean
  couponCode?: string
}

export class RegularPricingStrategy implements PricingStrategy {
  calculatePrice(basePrice: number, context: PricingContext): number {
    return basePrice * context.quantity
  }

  getDiscountInfo(): string {
    return "Regular pricing"
  }
}

export class BulkDiscountStrategy implements PricingStrategy {
  calculatePrice(basePrice: number, context: PricingContext): number {
    let discount = 0
    if (context.quantity >= 10) discount = 0.15
    else if (context.quantity >= 5) discount = 0.1
    else if (context.quantity >= 3) discount = 0.05

    return basePrice * context.quantity * (1 - discount)
  }

  getDiscountInfo(): string {
    return "Bulk discount: 5% off 3+, 10% off 5+, 15% off 10+"
  }
}

export class SeasonalSaleStrategy implements PricingStrategy {
  constructor(private saleDiscount = 0.25) {}

  calculatePrice(basePrice: number, context: PricingContext): number {
    const discountedPrice = basePrice * (1 - this.saleDiscount)
    return discountedPrice * context.quantity
  }

  getDiscountInfo(): string {
    return `Seasonal sale: ${this.saleDiscount * 100}% off`
  }
}

export class PremiumUserStrategy implements PricingStrategy {
  calculatePrice(basePrice: number, context: PricingContext): number {
    const discount = context.userType === "vip" ? 0.2 : 0.1
    return basePrice * context.quantity * (1 - discount)
  }

  getDiscountInfo(): string {
    return "Premium user discount applied"
  }
}

export class PricingCalculator {
  private strategy: PricingStrategy

  constructor(strategy: PricingStrategy) {
    this.strategy = strategy
  }

  setStrategy(strategy: PricingStrategy): void {
    this.strategy = strategy
  }

  calculateFinalPrice(
    basePrice: number,
    context: PricingContext,
  ): {
    finalPrice: number
    discountInfo: string
    savings: number
  } {
    const originalPrice = basePrice * context.quantity
    const finalPrice = this.strategy.calculatePrice(basePrice, context)

    return {
      finalPrice,
      discountInfo: this.strategy.getDiscountInfo(),
      savings: originalPrice - finalPrice,
    }
  }
}
