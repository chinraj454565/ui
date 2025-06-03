"use client"
import { useSubscribeToStockNotification } from "@/modules/product/mutations/stockNotification"
import { useCheckStockNotification } from "@/modules/product/queries/user-stock-notification"
import { Button } from "@mantine/core"
import { useEffect, useState } from "react"

interface NotifyMeButtonProps {
  email: string
  variantId: string
  className?: string
}

const NotifyMeButton: React.FC<NotifyMeButtonProps> = ({
  email,
  variantId,
  className,
}) => {
  const { mutate, isPending } = useSubscribeToStockNotification()
  const {
    isSubscribed: fetchedIsSubscribed,
    isLoading: isChecking,
    isError,
  } = useCheckStockNotification({
    email,
    variantId,
  })
  const [subscribed, setSubscribed] = useState(fetchedIsSubscribed)

  useEffect(() => {
    if (fetchedIsSubscribed) {
      setSubscribed(true)
    }
  }, [fetchedIsSubscribed])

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

  if (isError) {
    return <div>Error checking subscription status</div>
  }

  return (
    <Button
      size="compact-lg"
      className={`h-[40px] rounded-full text-sm md:text-base ${
        subscribed
          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
          : "bg-[#AE235B] hover:bg-[#77183E] text-white"
      } ${className || ""}`}
      onClick={handleSubscribe}
      loading={isPending}
      disabled={subscribed}
    >
      {subscribed ? "Subscribed" : "Notify Me"}
    </Button>
  )
}

export default NotifyMeButton