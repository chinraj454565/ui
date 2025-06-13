import { OrderClient } from "@/api/clients/OrderClient"
import { FC } from "react"
import { useMutation } from "@tanstack/react-query"
import { Button } from "@mantine/core"
import SignInRequiredAction from "@/modules/auth/components/signin-required-action"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"

interface BuyNowProps {
  handler: string
  size?: "lg" | "compact-lg"
  className?: string
}

const BuyNow: FC<BuyNowProps> = ({ handler, size = "lg", className }) => {
  const router = useRouter()
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()
  const { mutate: buyNow, isPending } = useMutation({
    mutationFn: () => new OrderClient().buyNow(handler),
    onSuccess: (data) => {
      // The response structure is: axios.data.data (where data.data is the cart object)
      const cartId = data?.data?.data?.id
      if (cartId) {
        router.push(`/checkout/${cartId}`)
      } else {
        console.error("No cart ID in response:", data)
        toast.error("Failed to checkout. Please try again.")
      }
    },
    onError: (error) => {
      console.error("Buy Now Error:", error)
      toast.error("Failed to create order. Please try again.")
    },
  })

  const handleClick = () => {
    if (isAuthenticated) {
      buyNow()
    } else {
      setCurrentView("sign-in-email")
    }
  }

  return (
    <Button
      classNames={{
        root: `h-full w-full rounded-full ${className || ""}`,
      }}
      onClick={handleClick}
      loading={isPending}
      variant='filled'
      color='primary'
      size={size}
    >
      Buy Now
    </Button>
  )
}

export default BuyNow
