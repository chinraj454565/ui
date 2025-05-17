"use client"
import { api } from "@/api"
import { IApiError } from "@/api/types"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import useSetting from "@/modules/store-settings/queries/use-settings"
import { Card } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { FC, useEffect, useMemo, useState } from "react"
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
  const [redirecting, setRedirecting] = useState(false)
  const {
    currentStep,
    setCurrentStep,
    isAddressValid,
    isPaymentValid,
    selectedAddress,
    selectedPaymentMethod,
    orderNote,
    reset,
  } = useCheckoutStore()

  const { data: showRewardPoint, isLoading: isRewartPointLoading } = useSetting(
    {
      key: "reward_product_purchase_reward_amount",
    }
  )
  const rewardPercent = Number(showRewardPoint?.data?.data?.value) || 0

  const rewardPoint = useMemo(() => {
    if (!cart?.subtotal) return 0
    return Math.floor((cart.subtotal / 100) * rewardPercent)
  }, [cart?.subtotal, rewardPercent])

  const completeCartMutation = useMutation({
    mutationFn: (cartId: string) =>
      api.cart.completeCart(cartId, {
        orderNote,
      }),
    onSuccess: (response) => {
      toast.success("Order placed successfully")

      const orderId = response?.data?.data?.id

      if (response?.data?.data?.paymentUrl) {
        setRedirecting(true)
        router.push(response?.data?.data?.paymentUrl)
        setTimeout(() => {
          setRedirecting(false)
        }, 5000)

        return
      }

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
      queryClient.invalidateQueries({
        queryKey: ["cart"],
        type: "all",
        refetchType: "all",
      })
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

    // if (cart?.totalItems === 0) {
    //   router.push("/cart")
    //   return
    // }
  }, [cart, router])

  if (!cart) {
    return <div>Loading...</div>
  }

  if (redirecting) {
    return (
      <div className='h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4'></div>
          <h2 className='text-xl font-medium text-gray-700'>
            Redirecting to payment page
          </h2>
          <p className='text-gray-500 mt-2'>
            Please wait while we process your request...
          </p>
        </div>
      </div>
    )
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
            <div className='sticky top-4'>
              <Card withBorder>
                <CartSummary cart={cart} onPlaceOrder={handleNextStep} />
              </Card>
              <div className='text-center mt-4'>
                <span className='text-xs text-[rgb(0,199,82)] '>
                  Rewards earned on this purchase
                  {isRewartPointLoading
                    ? 0
                    : " " +
                      Math.floor(rewardPoint) +
                      " " +
                      `(${Math.floor(rewardPoint / 10)}₹)`}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className='mt-8 mb-4 px-10'>
        <div className='bg-yellow-50 border border-yellow-100 rounded px-4 py-3 text-[13px] text-yellow-900'>
          <span className='font-semibold block mb-1'>Please Note</span>
          <span>
            Please note that our Sale Events might restrict the use of reward
            points. This is because while offering you some of our deepest
            discounts yet! However, this can vary depending on the terms and
            conditions of each specific sale or promotion.
          </span>
        </div>
      </div>
    </div>
  )
}

export default CheckoutTemplate
