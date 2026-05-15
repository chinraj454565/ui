"use client";
import { Button, Card } from "@mantine/core";
import type { FC } from "react";
import { useCart } from "../providers/CartProvider";

const PendingGiftPicker: FC = () => {
  const { cart, selectGift } = useCart();

  if (!cart.pendingGifts?.length) return null;

  return (
    <Card className="border rounded-lg p-4 bg-yellow-50">
      <h3 className="font-semibold mb-2">Pick your free gift</h3>

      {cart.pendingGifts.map((g) => {
        const remaining = g.slotCount - g.alreadySelectedVariantIds.length;
        return (
          <div key={g.ruleId} className="mb-3">
            <p className="text-sm mb-2">
              Pick {remaining} item{remaining === 1 ? "" : "s"}
            </p>
            <div className="flex flex-wrap gap-2">
              {g.optionVariantIds.map((variantId) => {
                const isPicked =
                  g.alreadySelectedVariantIds.includes(variantId);
                return (
                  <Button
                    key={variantId}
                    size="xs"
                    variant={isPicked ? "filled" : "outline"}
                    onClick={() => selectGift({ ruleId: g.ruleId, variantId })}
                    disabled={isPicked || remaining <= 0}
                  >
                    Variant {variantId.slice(0, 6)}…
                  </Button>
                );
              })}
            </div>
          </div>
        );
      })}
    </Card>
  );
};

export default PendingGiftPicker;
