"use client";
import { useAuthModalStore } from "@/modules/auth/store";
import { Alert, Button, Card, Loader } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { type FC, useEffect, useState } from "react";
import { PiInfoLight, PiPackageThin, PiX } from "react-icons/pi";
import Link from "next/link";

import SignedOut from "@/modules/auth/components/signed-out";
import { ICart } from "@/modules/types/cart";
import CostSummary from "../components/cost-summary";
import StandardCart from "../components/standard-cart";
import DiscountForm from "../forms/discount-form";
import FreeReturnsModal from "../models/free-returns-modal";
import { useCart } from "../providers/CartProvider";
import { kyApi } from "@/api/ky-api";
import { useStoreSetting } from "@/providers/store-setting-provider";
import RewardProgress from "../components/reward-progress";
import GiftProgressBar from "../components/gift-progress-bar";
import SimilarProducts from "@/modules/product/sections/bought-together";
import { usePixel } from "@/modules/pixel/hooks/use-pixel";
import BestPairedTogether from "../components/best-paired-together";
import CartProgressBars from "../components/cart-progress-bars";

interface CartTemplateProps {
  paymentFailed?: string;
}

const CartTemplate: FC<CartTemplateProps> = ({ paymentFailed }) => {
  const [
    freeReturnsModalOpened,
    { close: closeFreeReturnsModal, open: openFreeReturnsModal },
  ] = useDisclosure(false);

  const { trackViewCart } = usePixel();

  const { cart, isLoading } = useCart();

  const items = cart?.lineItems;

  const { title } = useStoreSetting();

  useEffect(() => {
    if (!cart) return;

    // Extract parameters
    const orderValue = cart.total;
    const currency = "INR";
    const contentIds =
      cart.lineItems?.map((item) => `variant_${item.variantId}`) || [];
    const contentNames = cart.lineItems?.map((item) => item.title) || [];
    const numItems =
      cart.lineItems?.reduce((sum, item) => sum + (item.quantity || 1), 0) || 0;
    const brands =
      cart.lineItems
        ?.map((item) => item.product?.brand?.title)
        .filter(Boolean) || [];
    const productCategories =
      cart.lineItems
        ?.map((item) =>
          item.product?.productCategories?.map((pc) => pc.category.name)
        )
        .filter(Boolean) || [];

    trackViewCart({
      value: orderValue,
      currency,
      content_ids: contentIds,
      content_names: contentNames,
      num_items: numItems,
      brands,
      product_categories: productCategories,
    });
  }, [cart, trackViewCart]);

  if (isLoading && !cart) return <Loader />;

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
            {items?.length && items?.length < 9
              ? `(0${items.length} Items)`
              : `(${items?.length} Items)`}
          </h1>

          {/* Progress Bars - Above the items list */}
          <CartProgressBars />

          {/* <RewardProgress /> */}

          <StandardCart cart={cart} />
        </div>

        <div className="xl:flex flex-col hidden gap-6 mb-5">
          <CostSummary cart={cart as ICart} />
        </div>
      </div>

      <div className="xl:hidden flex-col flex gap-6 mb-5">
        <CostSummary cart={cart as ICart} />
      </div>

      {/* Best Paired Together - Shows products that go well with cart items */}
      {cart?.id && cart.lineItems && cart.lineItems.length > 0 && (
        <BestPairedTogether cartId={cart.id} />
      )}
    </>
  );
};

export default CartTemplate;
