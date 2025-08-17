"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getActiveSales, type SaleEvent } from "@/lib/sales-service"

export function SaleBanner() {
  const [activeSales, setActiveSales] = useState<SaleEvent[]>([])
  const [timeLeft, setTimeLeft] = useState<Record<string, string>>({})

  useEffect(() => {
    setActiveSales(getActiveSales())
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft: Record<string, string> = {}

      activeSales.forEach((sale) => {
        const now = new Date().getTime()
        const endTime = new Date(sale.endDate).getTime()
        const difference = endTime - now

        if (difference > 0) {
          const days = Math.floor(difference / (1000 * 60 * 60 * 24))
          const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
          const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
          const seconds = Math.floor((difference % (1000 * 60)) / 1000)

          if (days > 0) {
            newTimeLeft[sale.id] = `${days}d ${hours}h ${minutes}m`
          } else {
            newTimeLeft[sale.id] = `${hours}h ${minutes}m ${seconds}s`
          }
        } else {
          newTimeLeft[sale.id] = "Ended"
        }
      })

      setTimeLeft(newTimeLeft)
    }, 1000)

    return () => clearInterval(timer)
  }, [activeSales])

  if (activeSales.length === 0) return null

  return (
    <div className="space-y-4">
      {activeSales.map((sale) => (
        <Card key={sale.id} className="bg-gradient-to-r from-red-500 to-pink-500 text-white border-0">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className="bg-white text-red-500">
                    {sale.type.replace("_", " ").toUpperCase()}
                  </Badge>
                  {sale.type === "flash_sale" && (
                    <Badge variant="secondary" className="bg-yellow-400 text-black animate-pulse">
                      ⚡ FLASH SALE
                    </Badge>
                  )}
                </div>
                <h2 className="text-2xl font-bold mb-1">{sale.name}</h2>
                <p className="text-white/90 mb-3">{sale.description}</p>
                <div className="flex items-center gap-4">
                  <div className="text-3xl font-bold">UP TO {sale.discountValue}% OFF</div>
                  {timeLeft[sale.id] && (
                    <div className="text-right">
                      <div className="text-sm text-white/80">Ends in</div>
                      <div className="text-xl font-mono font-bold">{timeLeft[sale.id]}</div>
                    </div>
                  )}
                </div>
              </div>
              <div className="text-right">
                <Button variant="secondary" size="lg" className="bg-white text-red-500 hover:bg-gray-100">
                  Shop Now
                </Button>
                <div className="text-sm text-white/80 mt-2">{sale.usedCount.toLocaleString()} people bought</div>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
