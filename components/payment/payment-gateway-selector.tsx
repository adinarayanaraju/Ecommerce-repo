"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { paymentMethods, type PaymentMethod } from "@/lib/payment-service"

interface PaymentGatewaySelectorProps {
  onSelectMethod: (method: PaymentMethod) => void
  selectedMethod?: PaymentMethod
}

export function PaymentGatewaySelector({ onSelectMethod, selectedMethod }: PaymentGatewaySelectorProps) {
  const [loading, setLoading] = useState<string | null>(null)

  const handleMethodSelect = async (method: PaymentMethod) => {
    setLoading(method.id)
    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 500))
    onSelectMethod(method)
    setLoading(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">💳 Select Payment Method</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {paymentMethods
          .filter((method) => method.enabled)
          .map((method) => (
            <Button
              key={method.id}
              variant={selectedMethod?.id === method.id ? "default" : "outline"}
              className="w-full justify-start h-auto p-4"
              onClick={() => handleMethodSelect(method)}
              disabled={loading === method.id}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{method.icon}</span>
                  <div className="text-left">
                    <div className="font-medium">{method.name}</div>
                    <div className="text-sm text-muted-foreground capitalize">{method.type.replace("_", " ")}</div>
                  </div>
                </div>
                {method.type === "cod" && <Badge variant="secondary">No charges</Badge>}
                {loading === method.id && (
                  <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full" />
                )}
              </div>
            </Button>
          ))}

        <div className="mt-4 p-3 bg-muted rounded-lg">
          <div className="text-sm text-muted-foreground">🔒 Your payment information is secure and encrypted</div>
        </div>
      </CardContent>
    </Card>
  )
}
