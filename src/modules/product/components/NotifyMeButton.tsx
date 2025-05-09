"use client"

import { useSubscribeToStockNotification } from "@/modules/product/mutations/stockNotification"
import { useCheckStockNotification } from "@/modules/product/queries/user-stock-notification"
import { Button } from "@mantine/core"
import { useEffect, useState } from "react"

interface NotifyMeButtonProps {
  email: string
  variantId: string
}

const NotifyMeButton: React.FC<NotifyMeButtonProps> = ({
  email,
  variantId,
}) => {
  const { mutate, isPending } = useSubscribeToStockNotification()
  const [subscribed, setSubscribed] = useState(false)

  const { isSubscribed, isLoading: isChecking } = useCheckStockNotification({
    email,
    variantId,
  })

  useEffect(() => {
    if (isSubscribed) {
      setSubscribed(true)
    }
  }, [isSubscribed])

  const handleSubscribe = () => {
    mutate(
      { email, variantId },
      {
        onSuccess: () => {
          setSubscribed(true)
        },
      }
    )
  }

  if (!email || !variantId || isChecking) return null

  return (
    <Button
      size='lg'
      fullWidth
      className={`rounded-full font-semibold text-sm mt-2 ${
        subscribed
          ? "bg-gray-300 text-gray-600 cursor-not-allowed"
          : "bg-[#AE235B] hover:bg-[#77183E] text-white"
      }`}
      onClick={handleSubscribe}
      loading={isPending}
      disabled={subscribed}
    >
      {subscribed ? "Already Subscribed" : "Notify Me When Available"}
    </Button>
  )
}

export default NotifyMeButton
