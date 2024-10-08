"use client"
import { api } from "@/api"
import { IApiResponse } from "@/api/types"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { ICart } from "@/modules/types/cart"
import { Card } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import { useRouter } from "next/navigation"
import type { FC } from "react"
import { toast } from "react-toastify"
import CartSummary from "../components/cart-summary"
import Delivery from "../sections/delivery"
import PaymentMethod from "../sections/payment-method"
import ShippingDetail from "../sections/shipping-detail"

interface CheckoutTemplateProps {}

const CheckoutTemplate: FC<CheckoutTemplateProps> = () => {
  const { cart } = useCartManager()

  const router = useRouter()

  const queryClient = useQueryClient()

  const completeCartMutation = useMutation({
    mutationFn: (cartId: string) => {
      return api.cart.completeCart(cartId)
    },
    onSuccess: (response) => {
      toast.success("Order placed successfully")
      queryClient.setQueryData(
        ["cart"],
        (oldData: AxiosResponse<IApiResponse<ICart>> | undefined) => {
          return {
            ...oldData,
            data: {
              ...oldData?.data,
              data: response?.data?.data,
            },
          } as AxiosResponse<IApiResponse<ICart>>
        }
      )
      queryClient.invalidateQueries({
        queryKey: ["cart"],
      })
      router.push("/order/success")
    },
    onError: (error) => {
      console.error("Error completing cart:", error)
      toast.error("Failed to place order. Please try again.")
    },
  })

  const handlePlaceOrder = () => {
    if (cart?.id) {
      completeCartMutation.mutate(cart.id)
    }
  }

  if (!cart) {
    return <div>Loading...</div>
  }

  return (
    <div className='max-w-6xl mx-auto lg:px-4  '>
      <div className='flex lg:flex-row flex-col lg:px-6'>
        <div className='flex-1 p-6 space-y-6 divide-y-2 divide-black'>
          <h1 className='text-3xl font-serif'>Checkout</h1>
          <ShippingDetail cart={cart} />
          <PaymentMethod />
          <Delivery cart={cart} onPlaceOrder={handlePlaceOrder} />
        </div>
        <div className='lg:w-[295px] mb-36 lg:mb-0 w-full lg:p-6 lg:px-6'>
          <Card withBorder>
            <CartSummary cart={cart} onPlaceOrder={handlePlaceOrder} />
          </Card>
        </div>
      </div>
    </div>
  )
}

export default CheckoutTemplate
