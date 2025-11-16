import { cn } from "@/libs/cn";
import { useSession } from "@/modules/auth/queries/use-session";
import { useAuthModalStore } from "@/modules/auth/store";
import RewardPointsDisplay from "@/modules/common/components/reward-points-display";
import { ICart } from "@/modules/types/cart";
import { Box, Button, Card, Divider, Group, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { type FC } from "react";
import { PiInfoLight } from "react-icons/pi";
import { toast } from "react-toastify";
import ShippingHandling from "../models/shipping-handling";
import { useCartStockStatus } from "../queries/use-cart-stock-status";
import { calculateFinalPrice } from "../utils";
import PriceDetails from "./price-details";
import DiscountLabel from "./discount-label";
import DiscountForm from "../forms/discount-form";
import RewardPointManager from "./reward-manager";
import DiscountFormCheckout from "../forms/discount-form-checkout";
import AvailableCouponsModal from "../modals/available-coupons-modal";

interface CostSummaryProps {
  cart: ICart;
}

const paymentMethods = [
  {
    name: "Visa",
    icon: "/payments/ccavenue.png",
  },
];

const CostSummary: FC<CostSummaryProps> = ({ cart }) => {
  const [
    shippingDetailsOpen,
    { toggle: toggleShippingDetails, close: closeShippingDetails },
  ] = useDisclosure();

  const [
    couponsModalOpened,
    { open: openCouponsModal, close: closeCouponsModal },
  ] = useDisclosure(false);

  const { data: stockStatus, isLoading: stockStatusLoading } =
    useCartStockStatus({ cartId: cart?.id || "" });

  const { customer } = useSession();
  const { setCurrentView } = useAuthModalStore();

  const { subtotal, shippingTotal, discountTotal, total } = cart ?? {};

  const router = useRouter();

  const handleCheckout = () => {
    if (customer?.id) {
      if (cart?.lineItems.length <= 0) {
        toast.error("Please add items to basket");
        // router.push('/checkout');
      } else {
        router.push("/checkout");
      }
    } else {
      setCurrentView("sign-in-email");
    }
  };

  return (
    <>
      <Card className="border w-full p-0">
        {cart?.lineItems.length > 0 && (
          <RewardPointsDisplay
            amount={cart?.subtotal ?? 0}
            isLoggedIn={!!customer}
            className=" mt-4 px-4"
            checkMinCartTotal={true}
            showAdditionalForReward={true}
          />
        )}
        <DiscountForm />

        {/* Available Coupons Button */}
        {cart?.lineItems.length > 0 && (
          <div className="px-3 pb-2">
            <button
              onClick={openCouponsModal}
              className="text-sm font-semibold text-primary hover:underline flex items-center gap-1"
            >
              Available Coupons
              <span className="text-lg">›</span>
            </button>
          </div>
        )}

        {customer && (
          <RewardPointManager
            autoApply={false}
            onSuccess={(cart) => {
              console.log("Points applied, cart updated:", cart);
            }}
          />
        )}
        <ShippingHandling
          opened={shippingDetailsOpen}
          onClose={closeShippingDetails}
        />

        {/* Available Coupons Modal */}
        <AvailableCouponsModal
          opened={couponsModalOpened}
          onClose={closeCouponsModal}
          cartId={cart?.id || ""}
        />

        <PriceDetails
          itemCount={cart?.lineItems.length ?? 0}
          subtotal={subtotal ?? 0}
          discountTotal={discountTotal ?? 0}
          shippingTotal={shippingTotal ?? 0}
          onToggleShippingDetails={toggleShippingDetails}
          currencyFormatter={(v) => `₹ ${v.toLocaleString("en-IN")}`}
        />
        {discountTotal > 0 && <DiscountLabel amount={discountTotal ?? 0} />}
        <div className="flex p-4">
          <Box>
            <Text size="xl" fw={700}>
              ₹{total.toLocaleString("en-IN")}
            </Text>
            <Text size="sm" className="whitespace-nowrap">
              Grand Total
            </Text>
          </Box>

          <button
            disabled={
              cart?.lineItems.length <= 0 ||
              !stockStatus?.data?.data?.status?.status
            }
            onClick={handleCheckout}
            className="ms-3 px-4 py-3 w-full max-w-[280px] font-semibold text-sm rounded-md bg-primary text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {stockStatusLoading
              ? "Checking stock..."
              : stockStatus?.data?.data?.status?.status === false
              ? "Sold out"
              : "Proceed to checkout"}
          </button>
        </div>
      </Card>
    </>
  );
};

export default CostSummary;
