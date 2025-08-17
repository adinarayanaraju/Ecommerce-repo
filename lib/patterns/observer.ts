export interface Observer {
  update(event: string, data: any): void
}

export interface Subject {
  addObserver(observer: Observer): void
  removeObserver(observer: Observer): void
  notifyObservers(event: string, data: any): void
}

export class OrderEventManager implements Subject {
  private observers: Observer[] = []

  addObserver(observer: Observer): void {
    this.observers.push(observer)
  }

  removeObserver(observer: Observer): void {
    this.observers = this.observers.filter((obs) => obs !== observer)
  }

  notifyObservers(event: string, data: any): void {
    this.observers.forEach((observer) => observer.update(event, data))
  }

  // Order lifecycle methods
  createOrder(order: any): void {
    this.notifyObservers("ORDER_CREATED", order)
  }

  updateOrderStatus(orderId: string, status: any): void {
    this.notifyObservers("ORDER_STATUS_UPDATED", { orderId, status })
  }

  cancelOrder(orderId: string): void {
    this.notifyObservers("ORDER_CANCELLED", { orderId })
  }
}

export class EmailNotificationObserver implements Observer {
  update(event: string, data: any): void {
    switch (event) {
      case "ORDER_CREATED":
        this.sendOrderConfirmationEmail(data)
        break
      case "ORDER_STATUS_UPDATED":
        this.sendOrderStatusEmail(data)
        break
      case "ORDER_CANCELLED":
        this.sendOrderCancellationEmail(data)
        break
    }
  }

  private sendOrderConfirmationEmail(order: any): void {
    console.log(`[v0] Sending order confirmation email for order ${order.id}`)
    // Email sending logic here
  }

  private sendOrderStatusEmail(data: { orderId: string; status: any }): void {
    console.log(`[v0] Sending status update email for order ${data.orderId}: ${data.status}`)
    // Email sending logic here
  }

  private sendOrderCancellationEmail(data: { orderId: string }): void {
    console.log(`[v0] Sending cancellation email for order ${data.orderId}`)
    // Email sending logic here
  }
}

export class InventoryObserver implements Observer {
  update(event: string, data: any): void {
    if (event === "ORDER_CREATED") {
      this.updateInventory(data)
    }
  }

  private updateInventory(order: any): void {
    console.log(`[v0] Updating inventory for order ${order.id}`)
    // Inventory update logic here
  }
}

export class AnalyticsObserver implements Observer {
  update(event: string, data: any): void {
    switch (event) {
      case "ORDER_CREATED":
        this.trackOrderCreated(data)
        break
      case "ORDER_STATUS_UPDATED":
        this.trackOrderStatusChange(data)
        break
    }
  }

  private trackOrderCreated(order: any): void {
    console.log(`[v0] Tracking order creation analytics for ${order.id}`)
    // Analytics tracking logic here
  }

  private trackOrderStatusChange(data: { orderId: string; status: any }): void {
    console.log(`[v0] Tracking status change analytics for ${data.orderId}`)
    // Analytics tracking logic here
  }
}
