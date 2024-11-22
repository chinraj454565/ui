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
    isAddressValid,
    isPaymentValid,
    selectedAddress,
    selectedPaymentMethod,
    editingAddress,
    editingPaymentMethod,
    isCreatingAddress,
    tempSelectedId,
    setCurrentStep,
    setEditingAddress,
    setEditingPaymentMethod,
  } = useCheckoutStore()
  const getButtonText = () => {
    if (editingAddress) {
      return "Use this address"
    }

    if (tempSelectedId) {
      return "Use this address"
    }

    if (editingPaymentMethod) {
      return "Use this payment method"
    }

    switch (currentStep) {
      case "shipping":
        return selectedAddress ? "Add shipping address" : "Add shipping address"
      case "payment":
        return selectedPaymentMethod
          ? "Select payment method"
          : "Select payment method"
      case "review":
        return "Place your order"
      default:
        return "Proceed to checkout"
    }
  }

  const handleButtonClick = async () => {
    // Handle shipping step
    if (currentStep === "shipping" || editingAddress) {
      if (tempSelectedId) {
        try {
          await handleAddressSelection({
            id: tempSelectedId,
          } as IAddress)
          setEditingAddress(false)
          setCurrentStep("payment")
        } catch (error) {
          toast.error("Failed to update shipping address")
        }
        return
      }
    }

    // Handle payment step
    if (currentStep === "payment" || editingPaymentMethod) {
      if (selectedPaymentMethod) {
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
    }

    // Handle review step
    if (currentStep === "review" && isEligibleForCheckout) {
      onPlaceOrder()
      return
    }
  }

  const isButtonDisabled = () => {
    // For editing address state
    if (editingAddress) {
      return !tempSelectedId // Button enabled only when a temp address is selected
    }

    // For editing payment state
    if (editingPaymentMethod) {
      return !selectedPaymentMethod // Button enabled only when a payment method is selected
    }

    // For normal flow states
    switch (currentStep) {
      case "shipping":
        if (isCreatingAddress) {
          return true // Always disabled when creating a new address
        }
        if (tempSelectedId) {
          return false // Enabled when temp address is selected
        }
        return !selectedAddress // Disabled if no address is selected

      case "payment":
        return !selectedPaymentMethod // Disabled if no payment method is selected

      case "review":
        return (
          !isEligibleForCheckout || !selectedAddress || !selectedPaymentMethod
        )

      default:
        return false
    }
  }
  return (
    <>
      {!isCreatingAddress && (
        <Button
          fullWidth
          disabled={isButtonDisabled()}
          onClick={handleButtonClick}
          {...props}
        >
          {getButtonText()}
        </Button>
      )}
    </>
  )
}

export default OrderButton
