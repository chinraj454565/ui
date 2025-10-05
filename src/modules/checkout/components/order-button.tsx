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

    // Always show "Place your order" when eligible
    if (isEligibleForCheckout) {
      return "Place your order";
    }

    // If address not selected, show select address
    if (!selectedAddress) {
      return "Select address";
    }

    return "Place your order";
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
        // Auto-advance to review since payment method is auto-selected
        setCurrentStep("review");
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

    // Place order when eligible
    if (isEligibleForCheckout) {
      console.log("[OrderButton] Placing order");
      onPlaceOrder();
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

      // Main logic: disable only if address not selected or not eligible for checkout
      // Check cart's shipping address directly instead of relying on store
      const hasAddress = !!(cart?.shippingAddress || selectedAddress);

      // Check if payment method is valid
      // If total is 0, payment method is not required
      // Otherwise, check if payment method is set
      const hasValidPayment = (cart?.total ?? 0) === 0 || !!cart?.paymentMethod;

      return !isEligibleForCheckout || !hasAddress || !hasValidPayment;
    })();

    console.log("[OrderButton] Button disabled state:", {
      disabled,
      currentStep,
      editingAddress,
      editingPaymentMethod,
      selectedPaymentMethod,
      selectedAddress,
      cartShippingAddress: cart?.shippingAddress,
      cartPaymentMethod: cart?.paymentMethod,
      cartTotal: cart?.total,
      tempSelectedId,
      isEligibleForCheckout,
      isPaymentMethodValid,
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
