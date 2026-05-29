"use client";

import ProductImage from "@/modules/product/components/product-image";
import { useCartLineProducts } from "@/modules/cart/queries/use-cart-line-products";
import { ICart } from "@/modules/types/cart";
import { IProduct, IProductVariant } from "@/modules/types/product";
import { Anchor, Card, Indicator } from "@mantine/core";
import Link from "next/link";
import { useMemo, type FC } from "react";
import OrderButton from "../components/order-button";
import { OrderNote } from "./order-note";
import { useStoreSetting } from "@/providers/store-setting-provider";

interface DeliveryProps {
  cart: ICart;
  onPlaceOrder: () => void;
}

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);

const Delivery: FC<DeliveryProps> = ({ cart, onPlaceOrder }) => {
  const { title } = useStoreSetting();

  // The hydrator's `cart.lineItems` stub doesn't carry product/variant,
  // so we read the new bag/line shape directly and resolve products via
  // `useCartLineProducts` (one cached query per unique productId).
  const lines = useMemo(
    () => cart?.bags?.flatMap((b) => b.lines) ?? [],
    [cart?.bags],
  );

  const { productsById } = useCartLineProducts(lines);

  return (
    <div className="py-4 flex flex-col gap-4">
      <h2 className="text-lg md:text-xl font-bold">Items and Delivery</h2>

      {lines.map((line) => {
        const product = productsById.get(line.productId);
        const variant = product?.variants?.find((v) => v.id === line.variantId);

        return (
          <Card withBorder key={line.id}>
            <div className="grid md:grid-cols-2 gap-4 mt-2">
              <div className="flex items-center gap-2">
                <div className="w-24 h-24">
                  <Indicator
                    inline
                    size="22"
                    label={line.quantity}
                    classNames={{ indicator: "!z-[100]" }}
                  >
                    <ProductImage
                      product={product as IProduct}
                      currentVariant={variant as IProductVariant}
                      alt={product?.title ?? ""}
                      width={150}
                      className="w-full aspect-square h-full object-cover"
                      height={150}
                    />
                  </Indicator>
                </div>
                <div className="flex flex-col gap-0.5 text-xs font-bold">
                  <p>
                    {product?.title ??
                      `Variant ${line.variantId.slice(0, 6)}…`}
                  </p>
                  <p>{formatPrice(line.unitPrice)}</p>
                </div>
              </div>
            </div>
          </Card>
        );
      })}

      <OrderNote />

      <Card withBorder className="w-full bg-white z-[1000] px-4 py-3">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <OrderButton
            cart={cart}
            onPlaceOrder={onPlaceOrder}
            radius="sm"
            fullWidth
            className="max-w-[205px]"
          />
          <div className="flex flex-col gap-0.5">
            <p className="text-sm font-semibold">
              Order Total: {formatPrice(cart?.total || 0)}
            </p>
            <p className="text-xs">
              By placing your order, you agree to {title}
              <Anchor
                component={Link}
                href="/privacy-policy"
                target="_blank"
                className="text-xs"
              >
                privacy notice
              </Anchor>{" "}
              and{" "}
              <Anchor
                component={Link}
                href="/terms-and-conditions"
                target="_blank"
                className="text-xs"
              >
                conditions of use.
              </Anchor>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Delivery;
