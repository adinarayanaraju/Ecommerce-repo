"use client"

import { UserMenu } from "@/components/auth/user-menu"
import { AdminSidebar } from "./admin-sidebar"

export function AdminHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center space-x-4">
          <AdminSidebar />
          <h1 className="text-xl font-semibold md:hidden">Admin</h1>
        </div>

        <UserMenu />
      </div>
    </header>
  )
}
