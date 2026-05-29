import { api } from "@/api"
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
    // The dedicated `buyNow` endpoint was removed in the order migration.
    // Until the single-product quick-buy flow is rebuilt on
    // POST /store/cart + /store/checkout/place-order, open the modal
    // against the customer's active cart. `handler` is retained for that
    // future rework.
    mutationFn: async () => {
      void handler
      return api.cart.mine()
    },
    onSuccess: (data) => {
      const cartId = data?.data?.data?.cartId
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
          root: `h-full px-0 ${
            className || ""
          } bg-white hover:bg-primary text-primary hover:text-white  `,
          label: "text-sm font-bold",
        }}
        onClick={handleClick}
        loading={isPending}
        variant='light'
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
