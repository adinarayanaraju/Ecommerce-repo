"use client"

import { Profiler, type ReactNode } from "react"

interface PerformanceProfilerProps {
  children: ReactNode
  id: string
  onRender?: (id: string, phase: string, actualDuration: number) => void
}

export function PerformanceProfiler({ children, id, onRender }: PerformanceProfilerProps) {
  const handleRender = (
    id: string,
    phase: "mount" | "update",
    actualDuration: number,
    baseDuration: number,
    startTime: number,
    commitTime: number,
  ) => {
    // Log performance metrics
    console.log(`[v0] Performance Profile - ${id}:`, {
      phase,
      actualDuration: `${actualDuration.toFixed(2)}ms`,
      baseDuration: `${baseDuration.toFixed(2)}ms`,
      startTime: `${startTime.toFixed(2)}ms`,
      commitTime: `${commitTime.toFixed(2)}ms`,
    })

    // Custom callback if provided
    if (onRender) {
      onRender(id, phase, actualDuration)
    }

    // Alert if component is slow
    if (actualDuration > 16) {
      // 60fps = 16.67ms per frame
      console.warn(`[v0] Slow component detected: ${id} took ${actualDuration.toFixed(2)}ms`)
    }
  }

  return (
    <Profiler id={id} onRender={handleRender}>
      {children}
    </Profiler>
  )
}
