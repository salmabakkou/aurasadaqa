"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

interface User {
    id: string
    name: string
}

interface AuthContextType {
    user: User | null
    login: () => void
    logout: () => void
    isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    login: () => { },
    logout: () => { },
    isAuthenticated: false,
})

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null)

    useEffect(() => {
        const stored = localStorage.getItem("user")
        if (stored) {
            Promise.resolve().then(() => {
                setUser({ id: "1", name: "User" })
            })
        }
    }, [])



    const login = () => {
        setUser({ id: "1", name: "User" })
        localStorage.setItem("user", "true")
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem("user")
        window.location.href = "/"
    }

    // While initializing, you might want to show a loader or just children
    // If we want to avoid flicker, we can return null until isInitialized is true
    // but that might break SSR. For now, let's just keep it simple.

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)

