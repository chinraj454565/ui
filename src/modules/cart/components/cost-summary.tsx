import { api } from "@/api";
import { useSession } from "@/modules/auth/queries/use-session";
import { useAuthModalStore } from "@/modules/auth/store";
import { ICart } from "@/modules/types/cart";
import { Box, Card, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useRouter } from "next/navigation";
import { type FC, useState } from "react";
import { toast } from "react-toastify";
import useSetting from "@/modules/store-settings/queries/use-settings";
import ShippingHandling from "../models/shipping-handling";
import AvailableCouponsModal from "../modals/available-coupons-modal";
import DiscountForm from "../forms/discount-form";
import DiscountLabel from "./discount-label";
import PriceDetails from "./price-details";
import { formatMoney } from "../utils/money";
import { useCart } from "../providers/CartProvider";
import {
  saveRestoreLines,
  RESTORE_LINES_KEY,
} from "../utils/restore-cart-lines";

interface CostSummaryProps {
  cart: ICart;
}

const CostSummary: FC<CostSummaryProps> = ({ cart }) => {
  const [
    shippingDetailsOpen,
    { toggle: toggleShippingDetails, close: closeShippingDetails },
  ] = useDisclosure();

  const [
    couponsModalOpened,
    { open: openCouponsModal, close: closeCouponsModal },
  ] = useDisclosure(false);

  const [isPreparing, setIsPreparing] = useState(false);
  const { customer } = useSession();
  const { setCurrentView } = useAuthModalStore();
  const { removeItem } = useCart();
  const router = useRouter();

  const {
    subtotal = 0,
    discountTotal = 0,
    shippingTotal = 0,
    total = 0,
  } = cart?.cartTotals ?? {};
  const bags = cart?.bags ?? [];
  const lineCount = bags.reduce((n, b) => n + b.lines.length, 0);

  const { data: showAvailableCouponsSetting } = useSetting({
    key: "show_available_coupons",
  });
  const showAvailableCoupons =
    showAvailableCouponsSetting?.data?.data?.value === "true";

  const handleCheckout = async () => {
    if (!customer?.id) {
      setCurrentView("sign-in-email");
      return;
    }
    if (lineCount <= 0) {
      toast.error("Please add items to basket");
      return;
    }

    // Multi-vendor handling: backend's prepare-checkout only accepts a
    // single-vendor cart. When the cart spans vendors, keep the first
    // bag in the cart, stash the other bags' lines for after the order,
    // and remove them now so the reservation can succeed.
    const purchasableBags = bags.filter((b) =>
      b.lines.some((l) => l.type !== "GIFT"),
    );
    const isMultiVendor = purchasableBags.length > 1;

    try {
      setIsPreparing(true);

      if (isMultiVendor) {
        const [primaryBag, ...rest] = purchasableBags;
        const otherBags = [
          ...rest,
          // gift-only bags (if any) get treated as "other" too — they
          // ride along with the first bag's order only if the same
          // vendor; otherwise stash & restore like the rest.
          ...bags.filter(
            (b) =>
              !b.lines.some((l) => l.type !== "GIFT") &&
              b.vendorId !== primaryBag.vendorId,
          ),
        ];

        const linesToStash = otherBags.flatMap((b) =>
          b.lines.map((l) => ({
            variantId: l.variantId,
            quantity: l.quantity,
          })),
        );

        if (linesToStash.length > 0) {
          // Stash the non-primary vendor lines so the place-order handler
          // can iterate through them after the first order succeeds.
          // The user sees one "Place your order" click; the multi-vendor
          // sequencing happens silently behind it.
          saveRestoreLines(linesToStash);

          for (const bag of otherBags) {
            for (const line of bag.lines) {
              await removeItem({ itemId: line.id });
            }
          }
        }
      }

      await api.cart.prepareCheckout();
      router.push("/checkout");
    } catch (error: any) {
      // If anything failed mid-split, drop the stash so the user doesn't
      // see a stale "restore after order" pending entry next time.
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(RESTORE_LINES_KEY);
      }
      const msg = error?.response?.data?.message ?? "Unable to start checkout";
      toast.error(msg);
    } finally {
      setIsPreparing(false);
    }
  };

  return (
    <Card className="border w-full p-0">
      <DiscountForm />

      {showAvailableCoupons && lineCount > 0 && (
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

      <ShippingHandling
        opened={shippingDetailsOpen}
        onClose={closeShippingDetails}
      />

      <AvailableCouponsModal
        opened={couponsModalOpened}
        onClose={closeCouponsModal}
        cartId={cart?.cartId ?? ""}
      />

      <PriceDetails
        itemCount={lineCount}
        subtotal={subtotal}
        discountTotal={discountTotal}
        shippingTotal={shippingTotal}
        onToggleShippingDetails={toggleShippingDetails}
        currencyFormatter={(v) => formatMoney(v)}
      />

      {discountTotal > 0 && <DiscountLabel amount={discountTotal} />}

      <div className="flex p-4">
        <Box>
          <Text size="xl" fw={700}>
            {formatMoney(total)}
          </Text>
          <Text size="sm" className="whitespace-nowrap">
            Grand Total
          </Text>
        </Box>

        <button
          disabled={lineCount <= 0 || isPreparing}
          onClick={handleCheckout}
          className="ms-3 px-4 py-3 w-full max-w-[280px] font-semibold text-sm rounded-md bg-primary text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPreparing ? "Preparing checkout…" : "Proceed to checkout"}
        </button>
      </div>
    </Card>
  );
};

export default CostSummary;
