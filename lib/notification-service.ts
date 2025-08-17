export interface Notification {
  id: string
  type: "order" | "payment" | "shipping" | "promotion" | "system"
  title: string
  message: string
  read: boolean
  createdAt: Date
  userId: string
  actionUrl?: string
  metadata?: Record<string, any>
}

export interface NotificationPreferences {
  email: {
    orderUpdates: boolean
    promotions: boolean
    newsletters: boolean
  }
  push: {
    orderUpdates: boolean
    promotions: boolean
    system: boolean
  }
  inApp: {
    all: boolean
  }
}

class NotificationService {
  private notifications: Notification[] = []
  private preferences: NotificationPreferences = {
    email: { orderUpdates: true, promotions: true, newsletters: false },
    push: { orderUpdates: true, promotions: false, system: true },
    inApp: { all: true },
  }

  constructor() {
    this.notifications = [
      {
        id: "1",
        type: "order",
        title: "Order Confirmed",
        message: "Your order #12345 has been confirmed and is being processed.",
        read: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
        userId: "user1",
        actionUrl: "/orders/12345",
      },
      {
        id: "2",
        type: "shipping",
        title: "Order Shipped",
        message: "Your order #12344 has been shipped and will arrive in 2-3 days.",
        read: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        userId: "user1",
        actionUrl: "/orders/12344",
      },
      {
        id: "3",
        type: "promotion",
        title: "Flash Sale Alert!",
        message: "Big Bang Sale: Up to 70% off on electronics. Limited time offer!",
        read: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        userId: "user1",
        actionUrl: "/sales/flash-sale",
      },
    ]
  }

  async getNotifications(userId: string): Promise<Notification[]> {
    return this.notifications
      .filter((n) => n.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  async getUnreadCount(userId: string): Promise<number> {
    return this.notifications.filter((n) => n.userId === userId && !n.read).length
  }

  async markAsRead(notificationId: string): Promise<void> {
    const notification = this.notifications.find((n) => n.id === notificationId)
    if (notification) {
      notification.read = true
    }
  }

  async markAllAsRead(userId: string): Promise<void> {
    this.notifications.filter((n) => n.userId === userId).forEach((n) => (n.read = true))
  }

  async createNotification(notification: Omit<Notification, "id" | "createdAt">): Promise<Notification> {
    const newNotification: Notification = {
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
    }

    this.notifications.unshift(newNotification)

    if (this.preferences.push.orderUpdates && notification.type === "order") {
      this.sendPushNotification(newNotification)
    }

    return newNotification
  }

  async sendEmailNotification(notification: Notification): Promise<void> {
    console.log(`[Email] Sending notification: ${notification.title} to user ${notification.userId}`)

    // In real implementation, integrate with email service like SendGrid, AWS SES, etc.
    const emailTemplate = this.generateEmailTemplate(notification)
    console.log("Email content:", emailTemplate)
  }

  private sendPushNotification(notification: Notification): void {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(notification.title, {
        body: notification.message,
        icon: "/favicon.ico",
        badge: "/favicon.ico",
        tag: notification.id,
      })
    }
  }

  private generateEmailTemplate(notification: Notification): string {
    return `
      <h2>${notification.title}</h2>
      <p>${notification.message}</p>
      ${notification.actionUrl ? `<a href="${notification.actionUrl}">View Details</a>` : ""}
      <p>Best regards,<br>Your Ecommerce Team</p>
    `
  }

  async requestPushPermission(): Promise<boolean> {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission()
      return permission === "granted"
    }
    return false
  }

  getPreferences(): NotificationPreferences {
    return this.preferences
  }

  updatePreferences(preferences: Partial<NotificationPreferences>): void {
    this.preferences = { ...this.preferences, ...preferences }
  }
}

export const notificationService = new NotificationService()
