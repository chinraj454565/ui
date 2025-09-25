"use client";
import { useCartEligibility } from "@/modules/cart/hooks/use-cart-eligibility";
import { useCartMutations } from "@/modules/cart/mutations/use-cart-mutations";
import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import { getPaymentMethod } from "@/modules/core/lib/payment";
import { ICart } from "@/modules/types/cart";
import { Anchor, Divider } from "@mantine/core";
import Link from "next/link";
import { FC } from "react";
import { useCheckout } from "../providers/checkout-provider";
import { useCheckoutStore } from "../store/use-checkout-store";
import OrderButton from "./order-button";
import { useStoreSetting } from "@/providers/store-setting-provider";
import PriceDetails from "@/modules/cart/components/price-details";
import { useDisclosure } from "@mantine/hooks";
import ShippingHandling from "@/modules/cart/models/shipping-handling";
import DiscountLabel from "@/modules/cart/components/discount-label";

interface CartSummaryProps {
  cart: ICart;
  onPlaceOrder: () => void;
}

const CartSummary: FC<CartSummaryProps> = ({ cart, onPlaceOrder }) => {
  const { isEligibleForCheckout } = useCartEligibility();
  const { handleAddressSelection } = useCartManager();
  const { updatePaymentMethodMutation } = useCartMutations(cart?.id);
  const { title } = useStoreSetting();

  const { setPaymentMethodSelected } = useCheckout();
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
  } = useCheckoutStore();

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const { subtotal, shippingTotal, discountTotal, total } = cart ?? {};
  const [
    shippingDetailsOpen,
    { toggle: toggleShippingDetails, close: closeShippingDetails },
  ] = useDisclosure();

  return (
    <>
      <div className="flex flex-col gap-4 ">
        <PriceDetails
          itemCount={cart?.lineItems.length ?? 0}
          subtotal={subtotal ?? 0}
          discountTotal={discountTotal ?? 0}
          shippingTotal={shippingTotal ?? 0}
          onToggleShippingDetails={toggleShippingDetails}
          currencyFormatter={(v) => `₹ ${v.toLocaleString("en-IN")}`}
          className={"!border-none !m-0 "}
        />
        <ShippingHandling
          opened={shippingDetailsOpen}
          onClose={closeShippingDetails}
        />
        {discountTotal > 0 && <DiscountLabel amount={discountTotal ?? 0} />}
        <div className="mb-2 ms-auto me-2">
          <div className="text-lg font-semibold">₹ {total}</div>
          <div className="ms-auto text-xs">Grand Total</div>
        </div>
      </div>
    </>
  );
};

export default CartSummary;
