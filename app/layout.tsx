import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { CartProvider } from "@/contexts/cart-context"
import { AdminProvider } from "@/contexts/admin-context"
import { NotificationProvider } from "@/contexts/notification-context"
import { SecurityProvider } from "@/components/security/security-provider"
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: "EcomPlatform - Complete Business Solution",
  description: "Integrated e-commerce, content management, and project collaboration platform",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        <SecurityProvider>
          <AuthProvider>
            <NotificationProvider>
              <AdminProvider>
                <CartProvider>
                  {children}
                  <Toaster />
                </CartProvider>
              </AdminProvider>
            </NotificationProvider>
          </AuthProvider>
        </SecurityProvider>
      </body>
    </html>
  )
}
