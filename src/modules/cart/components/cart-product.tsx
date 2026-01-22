import { api } from "@/api";
import { useSession } from "@/modules/auth/queries/use-session";
import { useAuthModalStore } from "@/modules/auth/store";
import ProductImage from "@/modules/product/components/product-image";
import { useOutOfStockForCart } from "@/modules/product/lib/stock";
import { ILineItem } from "@/modules/types/cart";
import { IProductOptionValue, IProductVariant } from "@/modules/types/product";
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list";
import { ActionIcon, Badge, Button, Indicator, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import type { FC } from "react";
import { useMemo } from "react";
import { IoTrashOutline } from "react-icons/io5";
import { toast } from "react-toastify";
import { useCartManager } from "../queries/use-cart-manager";
import Image from "next/image";

interface CartProductProps {
  lineItem: ILineItem;
}

const CartProduct: FC<CartProductProps> = (props) => {
  const { lineItem } = props;
  const variant = lineItem?.productVariant;
  const { cart, updateCartItemQuantity, removeCartItem } = useCartManager();
  const queryClient = useQueryClient();
  const { customer } = useSession();
  const { setCurrentView } = useAuthModalStore();

  const isOutOfStock = useOutOfStockForCart(variant);

  const { data: isProductInWishList } = useIsProductInWishList(
    lineItem?.variantId
  );

  const updateQuantityMutation = useMutation({
    mutationFn: (newQuantity: number) =>
      updateCartItemQuantity(lineItem.id, newQuantity, lineItem.product as any),
  });

  const isUpdating = updateQuantityMutation.isPending;

  // Check if we can increase quantity
  const canIncreaseQuantity = useMemo(() => {
    if (!variant) return false;

    // Check maximum quantity restriction
    // 0 or null means no restriction
    if (
      variant.maxQuantityPerCart &&
      variant.maxQuantityPerCart > 0 &&
      lineItem.quantity + 1 > variant.maxQuantityPerCart
    ) {
      return false;
    }

    return true;
  }, [variant, lineItem.quantity]);

  // Check if we can decrease quantity (for minimum quantity restriction)
  const canDecreaseQuantity = useMemo(() => {
    if (!variant) return true; // Allow decrease if no variant

    // Check minimum quantity restriction
    // 0 or null means no restriction
    if (
      variant.minQuantityPerCart &&
      variant.minQuantityPerCart > 0 &&
      lineItem.quantity - 1 < variant.minQuantityPerCart &&
      lineItem.quantity - 1 > 0
    ) {
      return false;
    }

    return true;
  }, [variant, lineItem.quantity]);

  const renderOptionValues = (variant: IProductVariant | null) => {
    if (!variant) return null;

    return variant?.optionValues?.map((optionValue: IProductOptionValue) => (
      <div key={optionValue.id} className="mb-2">
        <p className="text-sm text-gray-500 font-medium">
          {optionValue?.productOption?.title}:
          <span className="ml-2 text-gray-700">{optionValue?.value}</span>
        </p>
      </div>
    ));
  };

  const addCartItemToWishlistMutation = useMutation({
    mutationFn: (data: { lineItemId: string; variantId: string }) => {
      return api.cart.addItemToWishlist({
        id: cart?.id as string,
        lineItemId: data.lineItemId,
        variantId: data.variantId,
      });
    },
    onSuccess: (response) => {
      toast.success("Item added to wishlist successfully");
      queryClient.invalidateQueries({
        queryKey: ["wish-lists"],
        refetchType: "all",
      });
      queryClient.invalidateQueries({
        queryKey: ["cart"],
        type: "all",
        refetchType: "all",
      });
    },
  });

  return (
    <div className="grid md:grid-cols-[1fr_300px] pt-5 w-full grid-cols-1 p-3">
      <div className="pr-4 space-y-3">
        <div className="flex gap-2">
          <div className="md:w-[190px] w-[140px] h-[140px] md:h-[190px] rounded-2xl	">
            <ProductImage
              thumbnail={lineItem?.product?.thumbnail!}
              images={lineItem?.product?.images!}
              currentVariant={variant}
              className="rounded-2xl	 w-full h-full object-cover"
              width={300}
              height={300}
              alt={lineItem?.title as string}
              quality={100}
            />
          </div>
          <div className="flex flex-col justify-between flex-1">
            <div>
              <Link
                href={`/product/${lineItem?.product?.handle}`}
                className="text-sm"
              >
                <strong className="text-xs md:text-sm">
                  {lineItem?.product?.title}
                </strong>
              </Link>

              <p className="mt-3 ">
                <strong>₹{variant?.currentPrice}</strong>
              </p>

              {lineItem.freeGiftId && (
                <Badge className="mt-3" color="green">
                  Free Gift
                </Badge>
              )}
              {isOutOfStock && (
                <Badge className="mt-3" color="red">
                  Sold out
                </Badge>
              )}
            </div>
            {!lineItem.freeGiftId && (
              <div className="mt-auto  justify-between items-center">
                <div className="items-center flex gap-3">
                  <div className="flex items-center border border-gray-300 overflow-hidden px-2 rounded-sm">
                    <Button
                      variant="subtle"
                      size="md"
                      px={0}
                      className="w-8 h-[42px] text-lg"
                      onClick={() => {
                        if (lineItem.quantity === 1) {
                          // behave like delete icon
                          modals.openConfirmModal({
                            title: "Remove item from cart",
                            children: (
                              <Text>
                                Are you sure you want to remove this item from
                                your cart?
                              </Text>
                            ),
                            labels: { confirm: "Remove", cancel: "Cancel" },
                            onConfirm: () => {
                              removeCartItem(
                                lineItem?.id,
                                lineItem?.product as any
                              );
                            },
                          });
                        } else {
                          const newQuantity = lineItem.quantity - 1;
                          updateQuantityMutation.mutate(newQuantity);
                        }
                      }}
                      disabled={
                        isUpdating || isOutOfStock || !canDecreaseQuantity
                      }
                      loading={isUpdating}
                      styles={{
                        root: {
                          backgroundColor: "transparent",
                          "&:hover": {
                            backgroundColor: "transparent",
                            color: "inherit",
                          },
                        },
                      }}
                    >
                      −
                    </Button>

                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={lineItem.quantity}
                      disabled={isOutOfStock || isUpdating}
                      className="w-12 h-[42px] text-center text-sm focus:outline-none border-gray-300 appearance-none"
                      onChange={(e) => {
                        const newQuantity = parseInt(e.target.value, 10);
                        if (!isNaN(newQuantity)) {
                          if (newQuantity <= 0) {
                            // Show confirmation modal before removing
                            modals.openConfirmModal({
                              title: "Remove item from cart",
                              children: (
                                <Text>
                                  Are you sure you want to remove this item from
                                  your cart?
                                </Text>
                              ),
                              labels: { confirm: "Remove", cancel: "Cancel" },
                              onConfirm: () => {
                                removeCartItem(
                                  lineItem?.id,
                                  lineItem?.product as any
                                );
                              },
                            });
                          } else {
                            updateQuantityMutation.mutate(newQuantity);
                          }
                        }
                      }}
                    />

                    <Button
                      variant="subtle"
                      size="md"
                      px={0}
                      className="w-8 h-[42px] text-lg"
                      onClick={() => {
                        const newQuantity = Math.min(
                          100,
                          lineItem.quantity + 1
                        );
                        updateQuantityMutation.mutate(newQuantity);
                      }}
                      disabled={
                        isUpdating ||
                        lineItem.quantity >= 10 ||
                        isOutOfStock ||
                        !canIncreaseQuantity
                      }
                      loading={isUpdating}
                      styles={{
                        root: {
                          backgroundColor: "transparent",
                          "&:hover": {
                            backgroundColor: "transparent",
                            color: "inherit",
                          },
                        },
                      }}
                    >
                      +
                    </Button>
                  </div>

                  {/* Delete icon */}
                  <ActionIcon
                    variant="transparent"
                    onClick={() =>
                      modals.openConfirmModal({
                        title: "Remove item from cart",
                        children: (
                          <Text>
                            Are you sure you want to remove this item from your
                            cart?
                          </Text>
                        ),
                        labels: {
                          confirm: "Remove",
                          cancel: "Cancel",
                        },
                        onConfirm: () => {
                          removeCartItem(
                            lineItem?.id,
                            lineItem?.product as any
                          );
                        },
                      })
                    }
                    color="gray"
                    size="sm"
                    radius="xl"
                  >
                    <Image
                      src="/svg/delete.svg"
                      alt="ok icon"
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
