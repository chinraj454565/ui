"use client"
import { FC, useState, useEffect } from "react"
import { Button, Text, Divider, Card } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import ResponsiveModal from "@/modules/common/components/responsive-modal"
import BuyNowAddressModal from "./buy-now-address-modal"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import useAddresses from "@/modules/account/queries/use-addresses"
import { api } from "@/api"
import { IApiError } from "@/api/types"
import { getInitialReferral } from "@/libs/referral-parser"

interface BuyNowConfirmationModalProps {
  opened: boolean
  onClose: () => void
  onBack: () => void
}

const BuyNowConfirmationModal: FC<BuyNowConfirmationModalProps> = ({
  opened,
  onClose,
  onBack,
}) => {
  const { cart } = useCartManager()
  const { data: addresses } = useAddresses()
  const [addressModalOpened, setAddressModalOpened] = useState(false)
  const [redirecting, setRedirecting] = useState(false)
  const router = useRouter()
  const queryClient = useQueryClient()

  // Auto-select address logic
  useEffect(() => {
    if (addresses?.data?.data && !cart?.shippingAddress) {
      const addressList = addresses.data.data

      // Find default address first
      const defaultAddress = addressList.find((addr) => addr.isDefault)
      if (defaultAddress) {
        // Auto-select default address
        handleAddressSelection(defaultAddress)
        return
      }

      // If only one address, auto-select it
      if (addressList.length === 1) {
        handleAddressSelection(addressList[0])
      }
    }
  }, [addresses, cart?.shippingAddress])

  const handleAddressSelection = async (address: any) => {
    try {
      if (cart?.id) {
        await api.cart.updateCartById(cart.id, {
          shippingAddressId: address.id,
        })
        queryClient.invalidateQueries({ queryKey: ["cart"] })
      }
    } catch (error) {
      console.error("Failed to update address:", error)
      toast.error("Failed to update address")
    }
  }

  const completeCartMutation = useMutation({
    mutationFn: (cartId: string) =>
      api.cart.completeCart(cartId, {
        orderNote: "",
        referral: getInitialReferral() || document.referrer || undefined,
        userAgent: navigator.userAgent || undefined,
      }),
    onSuccess: (response) => {
      toast.success("Order placed successfully")
      onClose()

      // Handle payment URL redirection for non-zero total orders
      if (response?.data?.data?.paymentUrl) {
        setRedirecting(true)
        router.push(response?.data?.data?.paymentUrl)
        setTimeout(() => {
          setRedirecting(false)
        }, 5000)
        return
      }

      // Handle zero total orders - redirect to order success page with orderId
      const responseData = response?.data?.data as any
      if (responseData?.orderId && responseData?.isZeroTotal) {
        setRedirecting(true)
        router.push(`/order/success/${responseData.orderId}`)
        setTimeout(() => {
          setRedirecting(false)
        }, 3000)
        return
      }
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

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDeliveryDate = () => {
    const date = new Date()
    date.setDate(date.getDate() + 7) // Add 7 days for estimated delivery
    return date.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  const hasValidAddress = cart?.shippingAddress
  const canPlaceOrder = hasValidAddress

  if (redirecting) {
    return (
      <ResponsiveModal opened={opened} onClose={onClose} title=''>
        <div className='text-center py-8'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto mb-4'></div>
          <Text size='lg' fw={500}>
            Redirecting to payment page
          </Text>
          <Text size='sm' c='dimmed' mt={2}>
            Please wait while we process your request...
          </Text>
        </div>
      </ResponsiveModal>
    )
  }

  return (
    <>
      <ResponsiveModal
        opened={opened}
        onClose={onClose}
        title='Review Order'
        mobileMaxHeight={90}
        classNames={{
          title: "text-lg font-semibold",
          header: "border-b pb-4",
          body: "p-4",
        }}
      >
        <div className='space-y-6'>
          {/* Order Details */}
          <div className='space-y-4'>
            {/* Delivery Address */}
            <div className='space-y-3'>
              <Text size='sm' fw={600} c='gray.8'>
                Delivery to
              </Text>

              {hasValidAddress ? (
                <Card withBorder className='p-4'>
                  <div className='flex justify-between items-start'>
                    <div>
                      <Text size='sm' fw={500}>
                        {cart.shippingAddress?.firstName}{" "}
                        {cart.shippingAddress?.lastName}
                      </Text>
                      <Text size='xs' c='dimmed' mt={2}>
                        {cart.shippingAddress?.street}
                      </Text>
                      <Text size='xs' c='dimmed'>
                        {cart.shippingAddress?.city},{" "}
                        {cart.shippingAddress?.state}{" "}
                        {cart.shippingAddress?.zipCode}
                      </Text>
                    </div>
                    <Button
                      variant='subtle'
                      size='xs'
                      color='primary'
                      onClick={() => setAddressModalOpened(true)}
                    >
                      Change address
                    </Button>
                  </div>
                </Card>
              ) : (
                <Card withBorder className='p-4 text-center'>
                  <Text size='sm' c='dimmed' mb='xs'>
                    No delivery address selected
                  </Text>
                  <Button
                    size='sm'
                    color='red'
                    onClick={() => setAddressModalOpened(true)}
                  >
                    Add address
                  </Button>
                </Card>
              )}
            </div>

            {/* Payment Method */}
            <div className='space-y-3'>
              <Text size='sm' fw={600} c='gray.8'>
                Pay with
              </Text>
              <Card withBorder className='p-4'>
                <div className='flex items-center justify-between'>
                  <Text size='sm' fw={500}>
                    {(cart?.total ?? 0) === 0
                      ? "Paid with rewards/coupons"
                      : "Credit/Debit Card"}
                  </Text>
                  <Button
                    variant='subtle'
                    size='xs'
                    color='primary'
                    onClick={onBack}
                  >
                    Change payment
                  </Button>
                </div>
              </Card>
            </div>

            {/* Order Total */}
            <Card withBorder className='p-4'>
              <div className='flex justify-between items-center'>
                <Text fw={600} size='lg'>
                  Total Amount
                </Text>
                <Text fw={600} size='xl' c='primary.6'>
                  {formatPrice(cart?.total || 0)}
                </Text>
              </div>
              <Text size='xs' c='dimmed' mt='xs'>
                (includes tax)
              </Text>
            </Card>
          </div>

          {/* Place Order Button */}
          <div className='pt-4 border-t'>
            <Button
              onClick={handlePlaceOrder}
              size='lg'
              fullWidth
              color='primary'
              radius='md'
              disabled={!canPlaceOrder}
              loading={completeCartMutation.isPending}
            >
              {(cart?.total ?? 0) === 0 ? "PLACE ORDER" : "PLACE ORDER"}
            </Button>

            {!hasValidAddress && (
              <Text size='xs' c='red' ta='center' mt='xs'>
                Please add a delivery address to continue
              </Text>
            )}
          </div>
        </div>
      </ResponsiveModal>

      {/* Address Selection Modal */}
      <BuyNowAddressModal
        opened={addressModalOpened}
        onClose={() => setAddressModalOpened(false)}
      />
    </>
  )
}

export default BuyNowConfirmationModal
