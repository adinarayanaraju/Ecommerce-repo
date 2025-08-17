"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { AzureAnalyticsService, type ProductClickEvent } from "@/lib/azure/analytics-service"
import { useAuth } from "@/contexts/auth-context"

interface ProductClickTrackerProps {
  productId: string
  productName: string
  category: string
  price: number
  source?: "search" | "category" | "recommendation" | "direct"
  position?: number
  children: React.ReactNode
  className?: string
}

export function ProductClickTracker({
  productId,
  productName,
  category,
  price,
  source = "direct",
  position,
  children,
  className,
}: ProductClickTrackerProps) {
  const { user } = useAuth()
  const sessionId = useRef(
    typeof window !== "undefined" ? sessionStorage.getItem("sessionId") || Math.random().toString(36).substring(7) : "",
  )

  useEffect(() => {
    if (typeof window !== "undefined" && !sessionStorage.getItem("sessionId")) {
      sessionStorage.setItem("sessionId", sessionId.current)
    }
  }, [])

  const handleClick = async () => {
    const clickEvent: ProductClickEvent = {
      productId,
      productName,
      category,
      price,
      userId: user?.id,
      sessionId: sessionId.current,
      timestamp: new Date(),
      source,
      position,
    }

    await AzureAnalyticsService.trackProductClick(clickEvent)

    AzureAnalyticsService.trackUserBehavior("product_interaction", {
      productId,
      interactionType: "click",
      category,
      price,
    })
  }

  return (
    <div onClick={handleClick} className={className}>
      {children}
    </div>
  )
}
