"use client";
import { ICart } from "@/modules/types/cart";
import { FC } from "react";
import PriceDetails from "@/modules/cart/components/price-details";
import { useDisclosure } from "@mantine/hooks";
import ShippingHandling from "@/modules/cart/models/shipping-handling";
import DiscountLabel from "@/modules/cart/components/discount-label";

interface CartSummaryProps {
  cart: ICart;
  onPlaceOrder: () => void;
}

const CartSummary: FC<CartSummaryProps> = ({ cart, onPlaceOrder }) => {
  // Removed unused imports - cart-summary only displays price details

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
