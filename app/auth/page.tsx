"use client"

import { useState } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { SignupForm } from "@/components/auth/signup-form"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login")
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.push("/")
    }
  }, [user, router])

  if (user) {
    return null // Will redirect
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 p-4">
      <div className="w-full max-w-md">
        {mode === "login" ? (
          <LoginForm onSuccess={() => router.push("/")} onSwitchToSignup={() => setMode("signup")} />
        ) : (
          <SignupForm onSuccess={() => router.push("/")} onSwitchToLogin={() => setMode("login")} />
        )}
      </div>
    </div>
  )
}
