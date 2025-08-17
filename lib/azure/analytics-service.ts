import { appInsights } from "./azure-config"
import { AZURE_ENDPOINTS } from "./azure-config"

export interface ProductClickEvent {
  productId: string
  productName: string
  category: string
  price: number
  userId?: string
  sessionId: string
  timestamp: Date
  source: "search" | "category" | "recommendation" | "direct"
  position?: number
}

export interface ProductDemandData {
  productId: string
  productName: string
  totalClicks: number
  uniqueUsers: number
  clicksToday: number
  clicksThisWeek: number
  clicksThisMonth: number
  conversionRate: number
  demandScore: number
  trending: boolean
}

export class AzureAnalyticsService {
  // Track product clicks with detailed analytics
  static async trackProductClick(event: ProductClickEvent): Promise<void> {
    try {
      // Send to Azure Application Insights
      appInsights.trackEvent({
        name: "ProductClick",
        properties: {
          productId: event.productId,
          productName: event.productName,
          category: event.category,
          price: event.price.toString(),
          source: event.source,
          position: event.position?.toString(),
          userId: event.userId,
          sessionId: event.sessionId,
        },
        measurements: {
          price: event.price,
          position: event.position || 0,
        },
      })

      // Send to Azure Functions for detailed processing
      await fetch(AZURE_ENDPOINTS.TRACK_PRODUCT_CLICK, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(event),
      })

      console.log("[v0] Product click tracked successfully:", event.productId)
    } catch (error) {
      console.error("[v0] Error tracking product click:", error)
      // Fallback to local storage for offline scenarios
      this.storeClickLocally(event)
    }
  }

  // Get real-time product demand analytics
  static async getProductDemandAnalytics(productId?: string): Promise<ProductDemandData[]> {
    try {
      const url = productId
        ? `${AZURE_ENDPOINTS.GET_PRODUCT_ANALYTICS}?productId=${productId}`
        : AZURE_ENDPOINTS.GET_PRODUCT_ANALYTICS

      const response = await fetch(url)
      const data = await response.json()

      return data.products || []
    } catch (error) {
      console.error("[v0] Error fetching product analytics:", error)
      return []
    }
  }

  // Get demand insights and trending products
  static async getDemandInsights(): Promise<{
    trendingProducts: ProductDemandData[]
    highDemandProducts: ProductDemandData[]
    lowDemandProducts: ProductDemandData[]
    categoryDemand: { category: string; totalClicks: number; products: number }[]
  }> {
    try {
      const response = await fetch(AZURE_ENDPOINTS.GET_DEMAND_INSIGHTS)
      return await response.json()
    } catch (error) {
      console.error("[v0] Error fetching demand insights:", error)
      return {
        trendingProducts: [],
        highDemandProducts: [],
        lowDemandProducts: [],
        categoryDemand: [],
      }
    }
  }

  // Track user behavior patterns
  static trackUserBehavior(action: string, data: any): void {
    appInsights.trackEvent({
      name: "UserBehavior",
      properties: {
        action,
        ...data,
        timestamp: new Date().toISOString(),
      },
    })
  }

  // Store clicks locally as fallback
  private static storeClickLocally(event: ProductClickEvent): void {
    if (typeof window !== "undefined") {
      const clicks = JSON.parse(localStorage.getItem("pendingClicks") || "[]")
      clicks.push(event)
      localStorage.setItem("pendingClicks", JSON.stringify(clicks))
    }
  }

  // Sync offline clicks when online
  static async syncOfflineClicks(): Promise<void> {
    if (typeof window !== "undefined") {
      const pendingClicks = JSON.parse(localStorage.getItem("pendingClicks") || "[]")

      for (const click of pendingClicks) {
        try {
          await this.trackProductClick(click)
        } catch (error) {
          console.error("[v0] Error syncing offline click:", error)
        }
      }

      localStorage.removeItem("pendingClicks")
    }
  }
}
