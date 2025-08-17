import { lazy, Suspense } from "react"
import { Skeleton } from "@/components/ui/skeleton"

export const LazyAdminDashboard = lazy(() => import("@/app/admin/page"))
export const LazyProductCatalog = lazy(() => import("@/components/product-catalog"))
export const LazyCheckout = lazy(() => import("@/app/checkout/page"))
export const LazyOrderHistory = lazy(() => import("@/app/orders/page"))

const DashboardSkeleton = () => (
  <div className="space-y-6 p-6">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-32 w-full" />
      ))}
    </div>
    <Skeleton className="h-64 w-full" />
  </div>
)

const ProductSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {Array.from({ length: 8 }).map((_, i) => (
      <div key={i} className="space-y-4">
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    ))}
  </div>
)

export const SuspenseAdminDashboard = () => (
  <Suspense fallback={<DashboardSkeleton />}>
    <LazyAdminDashboard />
  </Suspense>
)

export const SuspenseProductCatalog = () => (
  <Suspense fallback={<ProductSkeleton />}>
    <LazyProductCatalog />
  </Suspense>
)

export const SuspenseCheckout = () => (
  <Suspense
    fallback={
      <div className="flex justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    }
  >
    <LazyCheckout />
  </Suspense>
)

export const SuspenseOrderHistory = () => (
  <Suspense
    fallback={
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    }
  >
    <LazyOrderHistory />
  </Suspense>
)
