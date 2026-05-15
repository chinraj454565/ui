"use client";

import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import { formatMoney } from "@/modules/cart/utils/money";
import { Button } from "@mantine/core";
import Link from "next/link";
import type { FC } from "react";
import CartItem from "./cart-item";

const CartLists: FC = () => {
  const { cart } = useCartManager();
  const allLines = cart.bags.flatMap((b) => b.lines);
  const totalItems = allLines.reduce((n, l) => n + l.quantity, 0);

  if (!allLines.length) {
    return (
      <div className="divide-y">
        <div className="h-[100px] py-3 flex justify-center items-center">
          Your cart is empty
        </div>
      </div>
    );
  }

  return (
    <div className="divide-y">
      <div>
        <div className="overflow-y-auto max-h-[300px]">
          {allLines.map((line) => (
            <CartItem key={line.id} line={line} />
          ))}
        </div>
        <div>
          <div className="flex justify-between items-center py-3 px-4">
            <p className="text-sm font-bold">
              Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})
            </p>
            <span>{formatMoney(cart.cartTotals.subtotal)}</span>
          </div>
          <Button component={Link} href="/cart" fullWidth>
            View Basket & Checkout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartLists;
