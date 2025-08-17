"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  BookOpen,
  Kanban,
  MessageSquare,
  Tag,
  Calendar,
  TrendingUp,
  FileText,
  Zap,
} from "lucide-react"

const sidebarItems = [
  {
    title: "Overview",
    items: [
      { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
      { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    ],
  },
  {
    title: "E-commerce",
    items: [
      { name: "Products", href: "/admin/products", icon: Package },
      { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
      { name: "Customers", href: "/admin/users", icon: Users },
      { name: "Coupons", href: "/admin/coupons", icon: Tag },
      { name: "Sales Events", href: "/admin/sales", icon: Zap },
    ],
  },
  {
    title: "Content",
    items: [
      { name: "Blog Posts", href: "/admin/blog", icon: BookOpen },
      { name: "Reviews", href: "/admin/reviews", icon: MessageSquare },
      { name: "Pages", href: "/admin/pages", icon: FileText },
    ],
  },
  {
    title: "Projects",
    items: [
      { name: "All Projects", href: "/admin/projects", icon: Kanban },
      { name: "Sprints", href: "/admin/sprints", icon: Calendar },
      { name: "Reports", href: "/admin/project-reports", icon: TrendingUp },
    ],
  },
  {
    title: "System",
    items: [{ name: "Settings", href: "/admin/settings", icon: Settings }],
  },
]

export function UnifiedAdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="pb-12 w-64">
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold">Admin Dashboard</h2>
          <ScrollArea className="h-[calc(100vh-8rem)]">
            <div className="space-y-6">
              {sidebarItems.map((section) => (
                <div key={section.title} className="px-3">
                  <h3 className="mb-2 px-4 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                    {section.title}
                  </h3>
                  <div className="space-y-1">
                    {section.items.map((item) => (
                      <Button
                        key={item.name}
                        variant={pathname === item.href ? "secondary" : "ghost"}
                        className={cn("w-full justify-start", pathname === item.href && "bg-secondary")}
                        asChild
                      >
                        <Link href={item.href}>
                          <item.icon className="mr-2 h-4 w-4" />
                          {item.name}
                        </Link>
                      </Button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}
