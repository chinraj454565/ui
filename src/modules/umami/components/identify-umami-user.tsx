"use client"

import { useSession } from "@/modules/auth/queries/use-session"
import { useUmami } from "@/modules/common/hooks/use-umami"
import { useEffect } from "react"

export function IdentifyUmamiUser() {
  const { customer, isAuthenticated } = useSession()
  const { umamiInstance } = useUmami()

  useEffect(() => {
    // Only identify if Umami is loaded, user is logged in, and has an ID
    if (isAuthenticated && customer?.id && umamiInstance?.identify) {
      
      // Umami Identify object
      const sessionData = {
        userId: customer.id,
        email: customer.email,
        name: `${customer.firstName} ${customer.lastName}`,
        // Add other properties you want to track in Umami
      }

      umamiInstance.identify(sessionData)
    }
  }, [isAuthenticated, customer, umamiInstance])

  // This component doesn't render anything
  return null
}