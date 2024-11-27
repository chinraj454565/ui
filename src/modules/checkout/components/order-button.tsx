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
    if (editingAddress && tempSelectedId) {
      return "Use this address"
    }

    if (editingPaymentMethod && selectedPaymentMethod) {
      return "Use this payment method"
    }

    if (currentStep === "review" && isEligibleForCheckout) {
      return "Place your order"
    }

    if (currentStep === "shipping") {
      return selectedAddress ? "Continue to payment" : "Select address"
    }

    if (currentStep === "payment") {
      return "Select payment method"
    }

    return "Proceed to checkout"
  }

  const handleButtonClick = async () => {
    if (editingAddress && tempSelectedId) {
      try {
        await handleAddressSelection({ id: tempSelectedId } as IAddress)
        setEditingAddress(false)
        setShowAddressList(false)
        setCurrentStep(selectedPaymentMethod ? "review" : "payment")
        return
      } catch (error) {
        toast.error("Failed to update shipping address")
        return
      }
    }

    if (editingPaymentMethod && selectedPaymentMethod) {
      try {
        await updatePaymentMethodMutation.mutateAsync(selectedPaymentMethod)
        setPaymentMethodSelected(selectedPaymentMethod)
        setEditingPaymentMethod(false)
        setCurrentStep("review")
        return
      } catch (error) {
        toast.error("Failed to update payment method")
        return
      }
    }

    if (currentStep === "review" && isEligibleForCheckout) {
      onPlaceOrder()
      return
    }

    if (currentStep === "shipping" && selectedAddress) {
      setCurrentStep("payment")
      return
    }

    if (currentStep === "payment" && selectedPaymentMethod) {
      setCurrentStep("review")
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
