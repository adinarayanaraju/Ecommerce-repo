export interface SaleEvent {
  id: string
  name: string
  description: string
  type: "flash_sale" | "seasonal" | "clearance" | "big_bang" | "festival"
  status: "draft" | "scheduled" | "active" | "ended"
  startDate: Date
  endDate: Date
  discountType: "percentage" | "fixed" | "bogo"
  discountValue: number
  minOrderValue?: number
  maxDiscount?: number
  applicableCategories: string[]
  applicableProducts: string[]
  usageLimit?: number
  usedCount: number
  bannerImage?: string
  createdAt: Date
  updatedAt: Date
}

export interface FlashSale extends SaleEvent {
  type: "flash_sale"
  flashDuration: number // in minutes
  stockLimit: number
  soldCount: number
}

// Mock sale events
export const saleEvents: SaleEvent[] = [
  {
    id: "big_bang_2024",
    name: "Big Bang Sale 2024",
    description: "Biggest sale of the year with up to 80% off on all categories",
    type: "big_bang",
    status: "active",
    startDate: new Date("2024-12-01"),
    endDate: new Date("2024-12-31"),
    discountType: "percentage",
    discountValue: 50,
    minOrderValue: 999,
    maxDiscount: 5000,
    applicableCategories: ["electronics", "clothing", "books", "home"],
    applicableProducts: [],
    usageLimit: 10000,
    usedCount: 2547,
    bannerImage: "/big-bang-banner.jpg",
    createdAt: new Date("2024-11-15"),
    updatedAt: new Date(),
  },
  {
    id: "flash_electronics",
    name: "Electronics Flash Sale",
    description: "2-hour flash sale on electronics",
    type: "flash_sale",
    status: "active",
    startDate: new Date(),
    endDate: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    discountType: "percentage",
    discountValue: 30,
    applicableCategories: ["electronics"],
    applicableProducts: [],
    usedCount: 156,
    createdAt: new Date(),
    updatedAt: new Date(),
  } as FlashSale,
]

// Sale management functions
export const createSaleEvent = async (
  saleData: Omit<SaleEvent, "id" | "usedCount" | "createdAt" | "updatedAt">,
): Promise<SaleEvent> => {
  const newSale: SaleEvent = {
    ...saleData,
    id: `sale_${Date.now()}`,
    usedCount: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  saleEvents.push(newSale)
  return newSale
}

export const calculateDiscountedPrice = (
  originalPrice: number,
  productId: string,
  categoryId: string,
): {
  discountedPrice: number
  discount: number
  saleEvent?: SaleEvent
} => {
  const activeSales = saleEvents.filter(
    (sale) =>
      sale.status === "active" &&
      new Date() >= sale.startDate &&
      new Date() <= sale.endDate &&
      (sale.applicableCategories.includes(categoryId) || sale.applicableProducts.includes(productId)),
  )

  if (activeSales.length === 0) {
    return { discountedPrice: originalPrice, discount: 0 }
  }

  // Apply the best discount
  const bestSale = activeSales.reduce((best, current) => (current.discountValue > best.discountValue ? current : best))

  let discount = 0
  if (bestSale.discountType === "percentage") {
    discount = (originalPrice * bestSale.discountValue) / 100
    if (bestSale.maxDiscount) {
      discount = Math.min(discount, bestSale.maxDiscount)
    }
  } else if (bestSale.discountType === "fixed") {
    discount = bestSale.discountValue
  }

  return {
    discountedPrice: Math.max(0, originalPrice - discount),
    discount,
    saleEvent: bestSale,
  }
}

export const getActiveSales = (): SaleEvent[] => {
  return saleEvents.filter(
    (sale) => sale.status === "active" && new Date() >= sale.startDate && new Date() <= sale.endDate,
  )
}
