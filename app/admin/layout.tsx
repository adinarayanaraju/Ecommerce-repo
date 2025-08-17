import type React from "react"
import { UnifiedAdminSidebar } from "@/components/admin/unified-admin-sidebar"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-background">
      <UnifiedAdminSidebar />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
