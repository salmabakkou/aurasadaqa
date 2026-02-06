"use client"

import React, { createContext, useContext, useState } from "react"

interface SadaqaContextType {
    isThinking: boolean
    setIsThinking: (value: boolean) => void
    activeFamilyId: string | null
    setActiveFamilyId: (id: string | null) => void
}

const SadaqaContext = createContext<SadaqaContextType | undefined>(undefined)

export function SadaqaProvider({ children }: { children: React.ReactNode }) {
    const [isThinking, setIsThinking] = useState(false)
    const [activeFamilyId, setActiveFamilyId] = useState<string | null>(null)

    return (
        <SadaqaContext.Provider
            value={{ isThinking, setIsThinking, activeFamilyId, setActiveFamilyId }}
        >
            {children}
        </SadaqaContext.Provider>
    )
}

export function useSadaqa() {
    const context = useContext(SadaqaContext)
    if (context === undefined) {
        throw new Error("useSadaqa must be used within a SadaqaProvider")
    }
    return context
}
