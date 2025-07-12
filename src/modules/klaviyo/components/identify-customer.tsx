"use client"

import { useSession } from "@/modules/auth/queries/use-session"
import { useKlaviyo } from "@/modules/common/hooks/use-klaviyo"
import { useEffect } from "react"

export function IdentifyCustomer() {
  const { customer, isAuthenticated } = useSession()
  const { identifyCustomer } = useKlaviyo()

  useEffect(() => {
    // Only identify if customer is authenticated and has an email
    if (isAuthenticated && customer?.email) {
      identifyCustomer({
        email: customer.email,
        first_name: customer.firstName,
        last_name: customer.lastName,
        phone_number: customer.phone,
      })
    }
  }, [isAuthenticated, customer, identifyCustomer])

  // This component doesn't render anything
  return null
}
