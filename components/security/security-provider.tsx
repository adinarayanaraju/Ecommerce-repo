"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { generateCSRFToken } from "@/lib/security"

interface SecurityContextType {
  csrfToken: string
  refreshCSRFToken: () => void
}

const SecurityContext = createContext<SecurityContextType | undefined>(undefined)

export function SecurityProvider({ children }: { children: React.ReactNode }) {
  const [csrfToken, setCSRFToken] = useState("")

  const refreshCSRFToken = () => {
    const newToken = generateCSRFToken()
    setCSRFToken(newToken)
    // Store in session storage for API calls
    sessionStorage.setItem("csrf-token", newToken)
  }

  useEffect(() => {
    refreshCSRFToken()
    // Refresh token every 30 minutes
    const interval = setInterval(refreshCSRFToken, 30 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  return <SecurityContext.Provider value={{ csrfToken, refreshCSRFToken }}>{children}</SecurityContext.Provider>
}

export function useSecurity() {
  const context = useContext(SecurityContext)
  if (!context) {
    throw new Error("useSecurity must be used within SecurityProvider")
  }
  return context
}
