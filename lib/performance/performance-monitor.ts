"use client"

import React from "react"

// Performance monitoring utilities
import { getCLS, getFID, getFCP, getLCP, getTTFB } from "web-vitals"

export class PerformanceMonitor {
  private static instance: PerformanceMonitor
  private metrics: Map<string, number> = new Map()

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor()
    }
    return PerformanceMonitor.instance
  }

  trackWebVitals() {
    getCLS((metric) => this.recordMetric("CLS", metric.value))
    getFID((metric) => this.recordMetric("FID", metric.value))
    getFCP((metric) => this.recordMetric("FCP", metric.value))
    getLCP((metric) => this.recordMetric("LCP", metric.value))
    getTTFB((metric) => this.recordMetric("TTFB", metric.value))
  }

  recordMetric(name: string, value: number) {
    this.metrics.set(name, value)
    console.log(`[Performance] ${name}: ${value}`)
  }

  getMetrics() {
    return Object.fromEntries(this.metrics)
  }

  // Component render time tracking
  trackComponentRender(componentName: string, renderTime: number) {
    const key = `component_${componentName}`
    this.recordMetric(key, renderTime)
  }

  // Bundle size tracking
  trackBundleSize(bundleName: string, size: number) {
    const key = `bundle_${bundleName}`
    this.recordMetric(key, size)
  }
}

// Performance profiler HOC
export function withPerformanceProfiler<T extends object>(Component: React.ComponentType<T>, componentName: string) {
  return function ProfiledComponent(props: T) {
    const startTime = performance.now()

    React.useEffect(() => {
      const endTime = performance.now()
      const renderTime = endTime - startTime
      PerformanceMonitor.getInstance().trackComponentRender(componentName, renderTime)
    })

    return <Component {...props} />
  }
}
