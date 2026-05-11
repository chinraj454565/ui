import { ICartLine } from "@/modules/types/cart";
import { IProduct } from "@/modules/types/product";
import { ActionIcon, Badge, Button, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import Image from "next/image";
import type { FC } from "react";
import { useCartManager } from "../queries/use-cart-manager";
import { formatMoney } from "../utils/money";

interface CartProductProps {
  line: ICartLine;
  product?: IProduct;
}

const CartProduct: FC<CartProductProps> = ({ line, product }) => {
  const { updateCartItemQuantity, removeCartItem } = useCartManager();

  const updateQuantityMutation = useMutation({
    mutationFn: (newQuantity: number) =>
      updateCartItemQuantity(line.id, newQuantity, product),
  });

  const isUpdating = updateQuantityMutation.isPending;
  const isGift = line.type === "GIFT";

  const confirmRemove = () =>
    modals.openConfirmModal({
      title: "Remove item from cart",
      children: (
        <Text>Are you sure you want to remove this item from your cart?</Text>
      ),
      labels: { confirm: "Remove", cancel: "Cancel" },
      onConfirm: () => removeCartItem(line.id, product),
    });

  return (
    <div className="grid md:grid-cols-[1fr_300px] pt-5 w-full grid-cols-1 p-3">
      <div className="pr-4 space-y-3">
        <div className="flex gap-2">
          <div className="md:w-[190px] w-[140px] h-[140px] md:h-[190px] rounded-2xl overflow-hidden bg-gray-100">
            {product?.thumbnail && (
              <Image
                src={product.thumbnail}
                alt={product.title ?? ""}
                width={300}
                height={300}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="flex flex-col justify-between flex-1">
            <div>
              {product?.handle ? (
                <Link href={`/product/${product.handle}`} className="text-sm">
                  <strong className="text-xs md:text-sm">
                    {product?.title ?? "Product"}
                  </strong>
                </Link>
              ) : (
                <strong className="text-xs md:text-sm">
                  {product?.title ?? `Variant ${line.variantId.slice(0, 6)}…`}
                </strong>
              )}

              <p className="mt-3">
                <strong>{formatMoney(line.unitPrice)}</strong>
                {line.priceDrifted && line.unitPriceAtAdd != null && (
                  <span className="ml-2 text-xs text-orange-600">
                    Price updated (was {formatMoney(line.unitPriceAtAdd)})
                  </span>
                )}
              </p>

              {isGift && (
                <Badge className="mt-3" color="green">
                  Free Gift
                </Badge>
              )}
              {line.allocatedDiscount > 0 && (
                <p className="mt-2 text-xs text-green-700">
                  Discount: −{formatMoney(line.allocatedDiscount)}
                </p>
              )}
            </div>

            {!isGift && (
              <div className="mt-auto justify-between items-center">
                <div className="items-center flex gap-3">
                  <div className="flex items-center border border-gray-300 overflow-hidden px-2 rounded-sm">
                    <Button
                      variant="subtle"
                      size="md"
                      px={0}
                      className="w-8 h-[42px] text-lg"
                      onClick={() => {
                        if (line.quantity === 1) {
                          confirmRemove();
                        } else {
                          updateQuantityMutation.mutate(line.quantity - 1);
                        }
                      }}
                      disabled={isUpdating}
                      loading={isUpdating}
                    >
                      −
                    </Button>

                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={line.quantity}
                      disabled={isUpdating}
                      className="w-12 h-[42px] text-center text-sm focus:outline-none border-gray-300 appearance-none"
                      onChange={(e) => {
                        const newQuantity = parseInt(e.target.value, 10);
                        if (Number.isNaN(newQuantity)) return;
                        if (newQuantity <= 0) {
                          confirmRemove();
                        } else {
                          updateQuantityMutation.mutate(newQuantity);
                        }
                      }}
                    />

                    <Button
                      variant="subtle"
                      size="md"
                      px={0}
                      className="w-8 h-[42px] text-lg"
                      onClick={() =>
                        updateQuantityMutation.mutate(
                          Math.min(100, line.quantity + 1),
                        )
                      }
                      disabled={isUpdating}
                      loading={isUpdating}
                    >
                      +
                    </Button>
                  </div>

                  <ActionIcon
                    variant="transparent"
                    onClick={confirmRemove}
                    color="gray"
                    size="sm"
                    radius="xl"
                    aria-label="Remove item"
                  >
                    <Image
                      src="/svg/delete.svg"
                      alt=""
                      width={16}
                      height={16}
                    />
                  </ActionIcon>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartProduct;
