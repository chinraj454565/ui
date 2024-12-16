"use client"
import { api } from "@/api"
import { IApiError } from "@/api/types"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { Card } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { FC, useEffect } from "react"
import { toast } from "react-toastify"
import CartSummary from "../components/cart-summary"
import Delivery from "../sections/delivery"
import PaymentMethod from "../sections/payment-method"
import ShippingDetail from "../sections/shipping-detail"
import { useCheckoutStore } from "../store/use-checkout-store"

const CheckoutTemplate: FC = () => {
  const { cart } = useCartManager()
  const router = useRouter()
  const queryClient = useQueryClient()
  const {
    currentStep,
    setCurrentStep,
    isAddressValid,
    isPaymentValid,
    selectedAddress,
    selectedPaymentMethod,
    reset,
  } = useCheckoutStore()

  const completeCartMutation = useMutation({
    mutationFn: (cartId: string) => api.cart.completeCart(cartId),
    onSuccess: (response) => {
      toast.success("Order placed successfully")

      const orderId = response?.data?.data?.id
      localStorage.setItem("completingOrder", "true")

      queryClient.invalidateQueries({
        queryKey: ["cart"],
        type: "all",
        refetchType: "all",
      })
      queryClient.invalidateQueries({
        queryKey: ["orders"],
        type: "all",
        refetchType: "all",
      })

      queryClient.invalidateQueries({
        queryKey: ["rewardTransactions"],
        type: "all",
        refetchType: "all",
      })

      router.push(`/order/success/${orderId}`)
    },
    onError: (error) => {
      console.error("Error completing cart:", error)
      const e = error as IApiError
      const errorMessage = e?.response?.data?.message
      toast.error(errorMessage || "Failed to place order. Please try again.")
    },
  })

  const handlePlaceOrder = () => {
    if (cart?.id) {
      completeCartMutation.mutate(cart.id)
    }
  }

  const handleNextStep = () => {
    if (currentStep === "shipping" && isAddressValid && selectedAddress) {
      setCurrentStep("payment")
    } else if (
      currentStep === "payment" &&
      isPaymentValid &&
      selectedPaymentMethod
    ) {
      setCurrentStep("review")
    } else if (currentStep === "review") {
      handlePlaceOrder()
    }
  }

  useEffect(() => {
    const isCompletingOrder = localStorage.getItem("completingOrder")

    if (isCompletingOrder) {
      localStorage.removeItem("completingOrder")
      return
    }

    if (!cart) {
      router.push("/cart")
    }

    if (cart?.totalItems === 0) {
      router.push("/cart")
      return
    }
  }, [cart, router])

  if (!cart) {
    return <div>Loading...</div>
  }

  return (
    <div className='max-w-6xl mx-auto lg:px-4'>
      {cart && (
        <div className='flex lg:flex-row flex-col lg:px-6'>
          <div className='flex-1 p-6 space-y-6'>
            <h1 className='text-3xl font-serif'>Checkout</h1>
            <ShippingDetail cart={cart} />
            <PaymentMethod />

            <Delivery cart={cart} onPlaceOrder={handlePlaceOrder} />
          </div>
          <div className='lg:w-[295px] mb-36 lg:mb-0 w-full lg:p-6 lg:px-6'>
            <Card withBorder>
              <CartSummary cart={cart} onPlaceOrder={handleNextStep} />
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}

export default CheckoutTemplate
