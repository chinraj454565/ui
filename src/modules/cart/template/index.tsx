"use client";
import { useDisclosure } from "@mantine/hooks";
import { Loader } from "@mantine/core";
import { type FC, useEffect } from "react";
import { PiX } from "react-icons/pi";
import Link from "next/link";

import { ICart } from "@/modules/types/cart";
import { useStoreSetting } from "@/providers/store-setting-provider";
import { usePixel } from "@/modules/pixel/hooks/use-pixel";
import CostSummary from "../components/cost-summary";
import StandardCart from "../components/standard-cart";
import FreeReturnsModal from "../models/free-returns-modal";
import PendingGiftPicker from "../components/pending-gift-picker";
import { useCart } from "../providers/CartProvider";
import CartFrequentlyBoughtTogether from "../components/cart-frequently-bought-together";

interface CartTemplateProps {
  paymentFailed?: string;
}

const CartTemplate: FC<CartTemplateProps> = ({ paymentFailed }) => {
  const [freeReturnsModalOpened, { close: closeFreeReturnsModal }] =
    useDisclosure(false);

  const { trackViewCart } = usePixel();
  const { cart, isLoading } = useCart();
  const allLines = cart.bags.flatMap((b) => b.lines);

  useStoreSetting();

  useEffect(() => {
    if (!cart.cartId) return;

    trackViewCart({
      value: cart.cartTotals.total,
      currency: "INR",
      content_ids: allLines.map((l) => `variant_${l.variantId}`),
      content_names: [],
      num_items: allLines.reduce((n, l) => n + l.quantity, 0),
      brands: [],
      product_categories: [],
    });
  }, [cart, trackViewCart]);

  if (isLoading && !cart.cartId) return <Loader />;

  return (
    <>
      <FreeReturnsModal
        opened={freeReturnsModalOpened}
        onClose={closeFreeReturnsModal}
      />

      {paymentFailed && (
        <div className="bg-red-100 border mb-5 border-red-500 text-red-500 p-3 pr-10 rounded-md relative">
          <Link
            href="/cart"
            className="absolute top-3 right-3 hover:bg-red-200 rounded-full p-1.5 transition-all duration-200 hover:scale-110 flex items-center justify-center"
            title="Close"
          >
            <PiX className="w-4 h-4" />
          </Link>
          There was an error processing your payment. The failed items are added
          to the cart.
        </div>
      )}

      <div className="grid xl:grid-cols-[1fr_400px] gap-10">
        <div className="flex flex-col gap-6 mb-5">
          <h1 className="md:text-2xl text-xl font-bold">
            My Cart{" "}
            {allLines.length > 0 && allLines.length < 10
              ? `(0${allLines.length} Items)`
              : `(${allLines.length} Items)`}
          </h1>

          <PendingGiftPicker />

          <StandardCart cart={cart} />
          <CartFrequentlyBoughtTogether />
        </div>

        <div className="xl:flex flex-col hidden gap-6 mb-5">
          <CostSummary cart={cart as ICart} />
        </div>
      </div>

      <div className="xl:hidden flex-col flex gap-6 mb-5">
        <CostSummary cart={cart as ICart} />
      </div>
    </>
  );
};

export default CartTemplate;
