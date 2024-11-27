import { useCartEligibility } from "@/modules/cart/hooks/use-cart-eligibility"
import { useCartMutations } from "@/modules/cart/mutations/use-cart-mutations"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { IAddress } from "@/modules/types/address"
import { ICart } from "@/modules/types/cart"
import { Button, ButtonProps } from "@mantine/core"
import type { FC } from "react"
import { toast } from "react-toastify"
import { useCheckout } from "../providers/checkout-provider"
import { useCheckoutStore } from "../store/use-checkout-store"

interface OrderButtonProps extends ButtonProps {
  cart: ICart
  onPlaceOrder: () => void
}

const OrderButton: FC<OrderButtonProps> = ({
  cart,
  onPlaceOrder,
  ...props
}) => {
  const { isEligibleForCheckout } = useCartEligibility()
  const { handleAddressSelection } = useCartManager()
  const { updatePaymentMethodMutation } = useCartMutations(cart?.id)
  const { setPaymentMethodSelected } = useCheckout()
  const {
    currentStep,
    selectedAddress,
    selectedPaymentMethod,
    editingAddress,
    editingPaymentMethod,
    isCreatingAddress,
    tempSelectedId,
    setCurrentStep,
    setEditingAddress,
    setEditingPaymentMethod,
    setShowAddressList,
  } = useCheckoutStore()

  const getButtonText = () => {
    if (editingAddress) {
      return tempSelectedId ? "Use this address" : "Select an address"
    }

    if (editingPaymentMethod) {
      return selectedPaymentMethod
        ? "Use this payment method"
        : "Select payment method"
    }

    if (
      currentStep === "payment" &&
      selectedPaymentMethod !== cart.paymentMethod
    ) {
      return "Use this payment method"
    }

    if (currentStep === "review" && isEligibleForCheckout) {
      return "Place your order"
    }

    if (currentStep === "shipping") {
      return selectedAddress ? "Continue to payment" : "Select address"
    }

    if (currentStep === "payment") {
      return selectedPaymentMethod || cart.paymentMethod
        ? "Select payment method"
        : "Select payment method"
    }

    return "Proceed to checkout"
  }

  const handleButtonClick = async () => {
    if (editingAddress) {
      if (!tempSelectedId) return

      try {
        await handleAddressSelection({ id: tempSelectedId } as IAddress)
        setEditingAddress(false)
        setShowAddressList(false)
        setCurrentStep(cart?.paymentMethod ? "review" : "payment")
      } catch (error) {
        toast.error("Failed to update shipping address")
      }
      return
    }

    if (
      editingPaymentMethod ||
      (currentStep === "payment" &&
        selectedPaymentMethod !== cart.paymentMethod)
    ) {
      if (!selectedPaymentMethod) return

      try {
        await updatePaymentMethodMutation.mutateAsync(selectedPaymentMethod)
        setPaymentMethodSelected(selectedPaymentMethod)
        setEditingPaymentMethod(false)
        setCurrentStep("review")
      } catch (error) {
        toast.error("Failed to update payment method")
      }
      return
    }

    if (currentStep === "review" && isEligibleForCheckout) {
      onPlaceOrder()
      return
    }

    if (currentStep === "shipping" && selectedAddress) {
      setCurrentStep("payment")
      return
    }
  }

  const isButtonDisabled = () => {
    if (editingAddress) {
      return !tempSelectedId
    }

    if (editingPaymentMethod) {
      return !selectedPaymentMethod
    }

    if (
      currentStep === "payment" &&
      selectedPaymentMethod !== cart.paymentMethod
    ) {
      return !selectedPaymentMethod
    }

    if (currentStep === "shipping") {
      return !selectedAddress && !tempSelectedId
    }

    if (currentStep === "payment") {
      return !selectedPaymentMethod && !cart.paymentMethod
    }

    if (currentStep === "review") {
      return (
        !isEligibleForCheckout ||
        !selectedAddress ||
        (!selectedPaymentMethod && !cart.paymentMethod)
      )
    }

    return true
  }

  if (isCreatingAddress) {
    return null
  }

  return (
    <Button
      fullWidth
      disabled={isButtonDisabled()}
      onClick={handleButtonClick}
      {...props}
    >
      {getButtonText()}
    </Button>
  )
}

export default OrderButton
