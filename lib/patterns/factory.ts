export interface PaymentGateway {
  processPayment(amount: number, currency: string, paymentData: any): Promise<any>
  refundPayment(transactionId: string, amount?: number): Promise<any>
  validatePayment(paymentData: any): boolean
}

export interface PaymentResult {
  success: boolean
  transactionId: string
  amount: number
  currency: string
  gateway: string
}

export interface RefundResult {
  success: boolean
  refundId: string
  amount: number
  transactionId: string
}

export class StripeGateway implements PaymentGateway {
  async processPayment(amount: number, currency: string, paymentData: any): Promise<PaymentResult> {
    // Stripe-specific implementation
    return {
      success: true,
      transactionId: `stripe_${Date.now()}`,
      amount,
      currency,
      gateway: "stripe",
    }
  }

  async refundPayment(transactionId: string, amount?: number): Promise<RefundResult> {
    return {
      success: true,
      refundId: `refund_${Date.now()}`,
      amount: amount || 0,
      transactionId,
    }
  }

  validatePayment(paymentData: any): boolean {
    return paymentData.cardNumber && paymentData.expiryDate && paymentData.cvv
  }
}

export class RazorpayGateway implements PaymentGateway {
  async processPayment(amount: number, currency: string, paymentData: any): Promise<PaymentResult> {
    // Razorpay-specific implementation
    return {
      success: true,
      transactionId: `razorpay_${Date.now()}`,
      amount,
      currency,
      gateway: "razorpay",
    }
  }

  async refundPayment(transactionId: string, amount?: number): Promise<RefundResult> {
    return {
      success: true,
      refundId: `rzp_refund_${Date.now()}`,
      amount: amount || 0,
      transactionId,
    }
  }

  validatePayment(paymentData: any): boolean {
    return paymentData.upiId || (paymentData.cardNumber && paymentData.expiryDate)
  }
}

export class PaymentGatewayFactory {
  private static gateways: Map<string, PaymentGateway> = new Map()

  static createGateway(type: "stripe" | "razorpay" | "paypal"): PaymentGateway {
    if (!this.gateways.has(type)) {
      switch (type) {
        case "stripe":
          this.gateways.set(type, new StripeGateway())
          break
        case "razorpay":
          this.gateways.set(type, new RazorpayGateway())
          break
        default:
          throw new Error(`Unsupported payment gateway: ${type}`)
      }
    }
    return this.gateways.get(type)!
  }
}

export interface Notification {
  id: string
  createdAt: Date
  read: boolean
  type: string
  channel: string
}

export class NotificationFactory {
  static createNotification(type: "email" | "push" | "sms", data: any): Notification {
    const baseNotification = {
      id: `notif_${Date.now()}`,
      createdAt: new Date(),
      read: false,
      ...data,
    }

    switch (type) {
      case "email":
        return { ...baseNotification, type: "email", channel: "email" }
      case "push":
        return { ...baseNotification, type: "push", channel: "push" }
      case "sms":
        return { ...baseNotification, type: "sms", channel: "sms" }
      default:
        throw new Error(`Unsupported notification type: ${type}`)
    }
  }
}
