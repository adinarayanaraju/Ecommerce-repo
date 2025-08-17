export interface PaymentGateway {
  id: string
  name: string
  enabled: boolean
  config: Record<string, any>
}

export interface PaymentMethod {
  id: string
  type: "card" | "wallet" | "upi" | "netbanking" | "cod"
  name: string
  icon: string
  enabled: boolean
}

export interface PaymentTransaction {
  id: string
  orderId: string
  amount: number
  currency: string
  status: "pending" | "processing" | "completed" | "failed" | "refunded"
  gateway: string
  method: string
  transactionId?: string
  createdAt: Date
  updatedAt: Date
}

// Mock payment gateways
export const paymentGateways: PaymentGateway[] = [
  {
    id: "stripe",
    name: "Stripe",
    enabled: true,
    config: {
      publishableKey: "pk_test_...",
      secretKey: "sk_test_...",
      webhookSecret: "whsec_...",
    },
  },
  {
    id: "razorpay",
    name: "Razorpay",
    enabled: true,
    config: {
      keyId: "rzp_test_...",
      keySecret: "test_secret_...",
      webhookSecret: "webhook_secret",
    },
  },
  {
    id: "paypal",
    name: "PayPal",
    enabled: true,
    config: {
      clientId: "client_id_...",
      clientSecret: "client_secret_...",
    },
  },
]

// Mock payment methods
export const paymentMethods: PaymentMethod[] = [
  { id: "card", type: "card", name: "Credit/Debit Card", icon: "💳", enabled: true },
  { id: "upi", type: "upi", name: "UPI", icon: "📱", enabled: true },
  { id: "netbanking", type: "netbanking", name: "Net Banking", icon: "🏦", enabled: true },
  { id: "wallet", type: "wallet", name: "Digital Wallet", icon: "👛", enabled: true },
  { id: "cod", type: "cod", name: "Cash on Delivery", icon: "💵", enabled: true },
]

// Payment processing functions
export const processPayment = async (paymentData: {
  amount: number
  currency: string
  gateway: string
  method: string
  orderId: string
}): Promise<PaymentTransaction> => {
  // Simulate payment processing
  await new Promise((resolve) => setTimeout(resolve, 2000))

  const transaction: PaymentTransaction = {
    id: `txn_${Date.now()}`,
    orderId: paymentData.orderId,
    amount: paymentData.amount,
    currency: paymentData.currency,
    status: Math.random() > 0.1 ? "completed" : "failed",
    gateway: paymentData.gateway,
    method: paymentData.method,
    transactionId: `${paymentData.gateway}_${Date.now()}`,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  return transaction
}

export const refundPayment = async (transactionId: string, amount?: number): Promise<boolean> => {
  // Simulate refund processing
  await new Promise((resolve) => setTimeout(resolve, 1500))
  return Math.random() > 0.2 // 80% success rate
}
