import { OrderClient } from "@/api/clients/OrderClient"
import { FC } from "react"
import { useMutation } from "@tanstack/react-query"
import { Button } from "@mantine/core"
import SignInRequiredAction from "@/modules/auth/components/signin-required-action"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

interface BuyNowProps {
  handler: string
}

const BuyNow: FC<BuyNowProps> = ({ handler }) => {
  const router = useRouter()
  const { mutate: buyNow, isPending } = useMutation({
    mutationFn: () => new OrderClient().buyNow(handler),
    onSuccess: (data) => {
      if (data?.data?.data?.id) {
        router.push(`/checkout/${data.data.data.id}`)
      } else {
        toast.error("Failed to checkout. Please try again.")
      }
    },
  })

  return (
    <SignInRequiredAction>
      <Button
        classNames={{
          root: "h-full py-4 bg-[#AE235B] hover:bg-[#77183E]",
        }}
        onClick={() => buyNow()}
        loading={isPending}
        variant='filled'
      >
        Buy Now
      </Button>
    </SignInRequiredAction>
  )
}

export default BuyNow
