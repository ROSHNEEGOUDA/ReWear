"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type SignupFormData = {
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
  agreeToTerms: boolean
}

type AuthContextType = {
  user: string | null
  login: (email: string, password: string) => Promise<boolean>
  signup: (data: SignupFormData) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000)) // fake delay
    if (email && password) {
      setUser(email)
      setIsLoading(false)
      return true
    }
    setIsLoading(false)
    return false
  }

  const signup = async (data: SignupFormData) => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000)) // fake delay

    // Example validation: check if passwords match
    if (data.password !== data.confirmPassword) {
      console.error("Passwords do not match")
      setIsLoading(false)
      return false
    }

    // For now, treat signup as a login with the provided email
    if (data.email) {
      setUser(data.email)
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
