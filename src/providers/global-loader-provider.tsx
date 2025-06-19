"use client"

import React, { createContext, useContext, useState, type ReactNode } from "react"

interface GlobalLoaderContextType {
  isLoading: boolean
  showLoader: () => void
  hideLoader: () => void
}

const GlobalLoaderContext = createContext<GlobalLoaderContextType | undefined>(
  undefined
)

export const useGlobalLoader = () => {
  const context = useContext(GlobalLoaderContext)
  if (context === undefined) {
    throw new Error("useGlobalLoader must be used within a GlobalLoaderProvider")
  }
  return context
}

interface GlobalLoaderProviderProps {
  children: ReactNode
}

export const GlobalLoaderProvider: React.FC<GlobalLoaderProviderProps> = ({
  children,
}) => {
  const [isLoading, setIsLoading] = useState(false)

  const showLoader = () => setIsLoading(true)
  const hideLoader = () => setIsLoading(false)

  const value = {
    isLoading,
    showLoader,
    hideLoader,
  }

  return (
    <GlobalLoaderContext.Provider value={value}>
      {children}
    </GlobalLoaderContext.Provider>
  )
}
