"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { api } from "@/api"
import { Center, Loader, Stack, Text } from "@mantine/core"

export default function AffiliateRedirectPage() {
  const params = useParams()
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)

  const code = params.code as string

  useEffect(() => {
    if (!code) {
      setError("Invalid affiliate link")
      return
    }

    const trackAndRedirect = async () => {
      try {
        const response = await api.affiliate.trackClick(code)
        const data = response.data.data

        if (!data) {
          throw new Error("Invalid response")
        }

        const { redirectUrl, affiliateLinkCode } = data

        // Store the affiliate code in localStorage for later use during checkout
        if (affiliateLinkCode) {
          localStorage.setItem("affiliateLinkCode", affiliateLinkCode)
          // Also store timestamp to handle expiration
          localStorage.setItem(
            "affiliateLinkTimestamp",
            Date.now().toString()
          )
        }

        // Redirect to the product or brand page
        if (redirectUrl) {
          router.replace(redirectUrl)
        } else {
          router.replace("/")
        }
      } catch (err: any) {
        console.error("Failed to track affiliate link:", err)
        setError("This affiliate link is invalid or has expired")
        // Redirect to home after a delay
        setTimeout(() => {
          router.replace("/")
        }, 3000)
      }
    }

    trackAndRedirect()
  }, [code, router])

  if (error) {
    return (
      <Center h="50vh">
        <Stack align="center" gap="md">
          <Text c="red" size="lg">
            {error}
          </Text>
          <Text c="dimmed" size="sm">
            Redirecting to homepage...
          </Text>
        </Stack>
      </Center>
    )
  }

  return (
    <Center h="50vh">
      <Stack align="center" gap="md">
        <Loader size="lg" />
        <Text c="dimmed">Redirecting...</Text>
      </Stack>
    </Center>
  )
}
