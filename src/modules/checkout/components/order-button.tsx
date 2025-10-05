import { useCartEligibility } from "@/modules/cart/hooks/use-cart-eligibility";
import { useCartMutations } from "@/modules/cart/mutations/use-cart-mutations";
import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import { useCartStockStatus } from "@/modules/cart/queries/use-cart-stock-status";
import { IAddress } from "@/modules/types/address";
import { ICart } from "@/modules/types/cart";
import { Button, ButtonProps } from "@mantine/core";
import type { FC } from "react";
import { toast } from "react-toastify";
import { useCheckout } from "../providers/checkout-provider";
import { useCheckoutStore } from "../store/use-checkout-store";

interface OrderButtonProps extends ButtonProps {
  cart: ICart;
  onPlaceOrder: () => void;
}

const OrderButton: FC<OrderButtonProps> = ({
  cart,
  onPlaceOrder,
  ...props
}) => {
  console.log("[OrderButton] Rendering with cart:", cart);

  const { isEligibleForCheckout } = useCartEligibility();
  const { data: stockStatus, isLoading: stockStatusLoading } =
    useCartStockStatus({ cartId: cart.id });
  const { handleAddressSelection } = useCartManager();
  const { updatePaymentMethodMutation } = useCartMutations(cart?.id);
  const { setPaymentMethodSelected, isPaymentMethodValid } = useCheckout();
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
    internallyEditingAddress,
  } = useCheckoutStore();

  console.log("[OrderButton] Current state:", {
    currentStep,
    selectedAddress,
    selectedPaymentMethod,
    editingAddress,
    editingPaymentMethod,
    isCreatingAddress,
    tempSelectedId,
    internallyEditingAddress,
    isEligibleForCheckout,
  });

  const getButtonText = () => {
    console.log("[OrderButton] Getting button text with state:", {
      editingAddress,
      currentStep,
      selectedPaymentMethod,
      editingPaymentMethod,
      isEligibleForCheckout,
      selectedAddress,
    });

    if (editingAddress) {
      return tempSelectedId ? "Use this address" : "Select an address";
    }

    if (editingPaymentMethod) {
      return selectedPaymentMethod
        ? "Use this payment method"
        : "Select payment method";
    }

    if (currentStep === "review" && isEligibleForCheckout) {
      return "Place your order";
    }

    if (currentStep === "shipping") {
      return selectedAddress ? "Continue to payment" : "Select address";
    }

    if (currentStep === "payment") {
      return selectedPaymentMethod
        ? "Continue to review"
        : "Select payment method";
    }

    return "Proceed to checkout";
  };

  const handleButtonClick = async () => {
    console.log("[OrderButton] Button clicked with state:", {
      editingAddress,
      currentStep,
      tempSelectedId,
      selectedPaymentMethod,
      isEligibleForCheckout,
      selectedAddress,
      editingPaymentMethod,
    });

    if (editingAddress) {
      if (!tempSelectedId) return;

      try {
        console.log(
          "[OrderButton] Updating shipping address with id:",
          tempSelectedId
        );
        await handleAddressSelection({ id: tempSelectedId } as IAddress);
        setEditingAddress(false);
        setShowAddressList(false);
        setCurrentStep(cart?.paymentMethod ? "review" : "payment");
        console.log("[OrderButton] Successfully updated shipping address");
      } catch (error) {
        console.error(
          "[OrderButton] Failed to update shipping address:",
          error
        );
        toast.error("Failed to update shipping address");
      }
      return;
    }

    // Only update payment method if user is actively editing
    if (editingPaymentMethod && selectedPaymentMethod) {
      try {
        console.log(
          "[OrderButton] Updating payment method:",
          selectedPaymentMethod
        );
        await updatePaymentMethodMutation.mutateAsync(selectedPaymentMethod);
        setPaymentMethodSelected(selectedPaymentMethod);
        setEditingPaymentMethod(false);
        setCurrentStep("review");
        console.log("[OrderButton] Successfully updated payment method");
      } catch (error) {
        console.error("[OrderButton] Failed to update payment method:", error);
        toast.error("Failed to update payment method");
      }
      return;
    }

    if (currentStep === "review" && isEligibleForCheckout) {
      console.log("[OrderButton] Placing order");
      onPlaceOrder();
      return;
    }

    if (currentStep === "shipping" && selectedAddress) {
      console.log("[OrderButton] Moving to payment step");
      setCurrentStep("payment");
      return;
    }

    // If on payment step with payment method already selected (auto-selected), just advance to review
    if (currentStep === "payment" && selectedPaymentMethod) {
      console.log(
        "[OrderButton] Moving to review step with auto-selected payment method"
      );
      setCurrentStep("review");
      return;
    }
  };

  const isButtonDisabled = () => {
    const disabled = (() => {
      if (editingAddress) {
        return !tempSelectedId;
      }

      if (editingPaymentMethod) {
        return !selectedPaymentMethod;
      }

      if (currentStep === "payment") {
        return !selectedPaymentMethod;
      }

      if (currentStep === "shipping") {
        return !selectedAddress && !tempSelectedId;
      }

      if (currentStep === "review") {
        return (
          !isEligibleForCheckout || !selectedAddress || !isPaymentMethodValid
        );
      }

      return true;
    })();

    console.log("[OrderButton] Button disabled state:", {
      disabled,
      currentStep,
      editingAddress,
      editingPaymentMethod,
      selectedPaymentMethod,
      selectedAddress,
      tempSelectedId,
      isEligibleForCheckout,
    });

    return disabled;
  };

  if (isCreatingAddress || internallyEditingAddress) {
    console.log("[OrderButton] Rendering null due to address creation/editing");
    return null;
  }

  const buttonText = getButtonText();
  const buttonDisabled = isButtonDisabled();

  console.log("[OrderButton] Final render state:", {
    buttonText,
    buttonDisabled,
  });

  return (
    <Button
      disabled={buttonDisabled || !stockStatus?.status}
      onClick={handleButtonClick}
      {...props}
    >
      {!stockStatusLoading && !stockStatus?.status
        ? "Some items are Sold out"
        : buttonText}
    </Button>
  );
};

export default OrderButton;
