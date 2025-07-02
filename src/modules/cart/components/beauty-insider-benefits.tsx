import { api } from "@/api"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { FC } from "react"
import { useState } from "react"
import { toast } from "react-toastify"
import { useCartManager } from "../queries/use-cart-manager"

interface BeautyInsiderBenefitsProps {}

const BeautyInsiderBenefits: FC<BeautyInsiderBenefitsProps> = () => {
  const { setCurrentView } = useAuthModalStore()
  const { customer } = useSession()
  const [promoCode, setPromoCode] = useState("")
  const queryClient = useQueryClient()
  const { cart } = useCartManager()
  const queryKey = customer ? ["cart", customer?.id] : ["cart"]

  const applyPromoCodeMutation = useMutation({
    mutationFn: (code: string) =>
      api.cart.updateCartById(cart?.id as string, {
        discounts: [{ code }],
      }),
    onSuccess: (response) => {
      toast.success("Promo code applied successfully")
      queryClient.setQueryData(queryKey, () => {
        return response?.data?.data
      })
      setPromoCode("")
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to apply promo code")
    },
  })

  const handleApplyPromoCode = () => {
    if (promoCode.trim()) {
      applyPromoCodeMutation.mutate(promoCode)
    }
  }

  return (
    <div className='bg-secondary p-4 rouned-lg flex flex-col gap-4'>
      
    </div>
  )
}

export default BeautyInsiderBenefits
