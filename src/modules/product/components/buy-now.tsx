import { OrderClient } from "@/api/clients/OrderClient"
import { FC, useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { Button } from "@mantine/core"
import { toast } from "react-toastify"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import BuyNowModal from "./buy-now-modal"

interface BuyNowProps {
  handler: string
  size?: "lg" | "compact-lg"
  className?: string
}

const BuyNow: FC<BuyNowProps> = ({ handler, size = "lg", className }) => {
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()
  const [modalOpened, setModalOpened] = useState(false)
  const [cartId, setCartId] = useState<string | null>(null)

  const { mutate: buyNow, isPending } = useMutation({
    mutationFn: () => new OrderClient().buyNow(handler),
    onSuccess: (data) => {
      // The response structure is: axios.data.data (where data.data is the cart object)
      const cartId = data?.data?.data?.id
      if (cartId) {
        setCartId(cartId)
        setModalOpened(true)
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

  const handleModalClose = () => {
    setModalOpened(false)
    setCartId(null)
  }

  return (
    <>
      <Button
        classNames={{
          root: `h-full rounded-full  ${className || ""}`,
          label: "overflow-auto",
        }}
        onClick={handleClick}
        loading={isPending}
        variant='light'
        color='primary'
        size={size}
      >
        Buy Now
      </Button>

      {cartId && (
        <BuyNowModal
          opened={modalOpened}
          onClose={handleModalClose}
          cartId={cartId}
        />
      )}
    </>
  )
}

export default BuyNow
