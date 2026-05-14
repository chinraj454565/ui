import { cn } from "@/libs/cn";
import { useSession } from "@/modules/auth/queries/use-session";
import { useAuthModalStore } from "@/modules/auth/store";
import { useCart } from "@/modules/cart/providers/CartProvider";
import ProductImage from "@/modules/product/components/product-image";
import { IProduct, IProductVariant } from "@/modules/types/product";
import { useAddToWishList } from "@/modules/wish-list/mutations/use-add-to-wish-list";
import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list";
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list";
import {
  ActionIcon,
  Badge,
  Button,
  Group,
  Rating,
  Tooltip,
} from "@mantine/core";
import Link from "next/link";
import type { FC } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { HiHeart, HiMinus, HiOutlineHeart, HiPlus } from "react-icons/hi2";

const calculateDiscount = (
  currentPrice?: number,
  originalPrice?: number
): number | null => {
  if (!currentPrice || !originalPrice || currentPrice >= originalPrice)
    return null;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};

// Search API returns money in integer minor units (paise). Convert to rupees
// for display.
const toRupees = (paise?: number | null): number =>
  Math.floor(((paise ?? 0) as number) / 100);

interface SearchCardProps {
  product: IProduct;
}

const SearchCard: FC<SearchCardProps> = ({ product }) => {
  const { isAuthenticated } = useSession();
  const { setCurrentView } = useAuthModalStore();
  const { addItemToCart, updateItemQuantity, removeItem, cart } = useCart();
  const [showVariants, setShowVariants] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    null
  );

  const { data: isProductInWishList } = useIsProductInWishList(
    product?.variants[0]?.id
  );

  const { mutate: addToWishList, isPending: isAddingToWishList } =
    useAddToWishList();

  const { mutate: removeFromWishList, isPending: isRemovingFromWishList } =
    useRemoveFromWishList();

  const firstVariant = useMemo(() => product.variants[0], [product.variants]);
  const discountPercentage = useMemo(
    () =>
      calculateDiscount(
        firstVariant?.currentPrice,
        firstVariant?.originalPrice
      ),
    [firstVariant?.currentPrice, firstVariant?.originalPrice]
  );

  const priceRange = useMemo(() => {
    if (product.variants.length === 1) return null;
    const prices = product.variants.map((v) => v.currentPrice || 0);
    return {
      min: toRupees(Math.min(...prices)),
      max: toRupees(Math.max(...prices)),
    };
  }, [product.variants]);

  useEffect(() => {
    if (isAdded) {
      const timer = setTimeout(() => {
        setIsAdded(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isAdded]);

  const getVariantCartItem = useCallback(
    (variant: IProductVariant) => {
      return (
        cart?.lineItems?.find((item: any) => item.variantId === variant.id) ||
        null
      );
    },
    [cart]
  );

  const getVariantCartQuantity = useCallback(
    (variant: IProductVariant) => {
      const cartItem = getVariantCartItem(variant);
      return cartItem ? cartItem.quantity : 0;
    },
    [getVariantCartItem]
  );

  const isVariantOutOfStock = useCallback(
    (variant: IProductVariant) => {
      const variantInCart = getVariantCartItem(variant);
      return (
        variant.inventoryQuantity === null ||
        variant.inventoryQuantity === undefined ||
        variant.inventoryQuantity <= 0 ||
        (variantInCart && variantInCart.quantity >= variant.inventoryQuantity)
      );
    },
    [getVariantCartItem]
  );

  useEffect(() => {
    if (showVariants) {
      const firstAvailableVariant = product.variants.find(
        (v) => !isVariantOutOfStock(v)
      );
      setSelectedVariantId(firstAvailableVariant?.id || null);
    }
  }, [showVariants, product.variants, isVariantOutOfStock]);

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      setCurrentView("sign-in-email");
      return;
    }
    if (isProductInWishList) {
      removeFromWishList(product?.variants[0]?.id);
    } else {
      addToWishList(product?.variants[0]?.id);
    }
  };

  const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

  // Check if adding to cart would violate quantity restrictions
  const canAddToCart = useCallback(
    (variant: IProductVariant) => {
      const cartItem = getVariantCartItem(variant);
      const currentCartQuantity = cartItem?.quantity || 0;
      const newTotalQuantity = currentCartQuantity + 1;

      // Check minimum quantity restriction (only when cart is empty for this variant)
      // 0 or null means no restriction
      if (
        variant.minQuantityPerCart &&
        variant.minQuantityPerCart > 0 &&
        currentCartQuantity === 0 &&
        1 < variant.minQuantityPerCart
      ) {
        return false;
      }

      // Check maximum quantity restriction
      // 0 or null means no restriction
      if (
        variant.maxQuantityPerCart &&
        variant.maxQuantityPerCart > 0 &&
        newTotalQuantity > variant.maxQuantityPerCart
      ) {
        return false;
      }

      return true;
    },
    [getVariantCartItem]
  );

  // Check if we can increase quantity
  const canIncreaseQuantity = useCallback(
    (variant: IProductVariant) => {
      const cartItem = getVariantCartItem(variant);
      if (!cartItem) return false;

      // Check maximum quantity restriction
      // 0 or null means no restriction
      if (
        variant.maxQuantityPerCart &&
        variant.maxQuantityPerCart > 0 &&
        cartItem.quantity + 1 > variant.maxQuantityPerCart
      ) {
        return false;
      }

      return true;
    },
    [getVariantCartItem]
  );

  // Get tooltip message for increment button
  const getIncrementTooltip = useCallback(
    (variant: IProductVariant) => {
      const cartItem = getVariantCartItem(variant);
      if (!cartItem) return null;

      // Check if at max quantity
      if (
        variant.maxQuantityPerCart &&
        variant.maxQuantityPerCart > 0 &&
        cartItem.quantity >= variant.maxQuantityPerCart
      ) {
        return "Max quantity reached";
      }

      if (isVariantOutOfStock(variant)) {
        return "Out of stock";
      }

      return null;
    },
    [getVariantCartItem, isVariantOutOfStock]
  );

  const handleAddToCart = async (variant: IProductVariant) => {
    if (isVariantOutOfStock(variant) || !canAddToCart(variant)) return;

    setIsLoading(true);
    try {
      await addItemToCart({
        cartId: cart?.id || "",
        productId: product.id,
        variantId: variant.id,
        quantity: 1,
        type: "PRODUCT",
        product,
      });

      setShowVariants(false);
      setIsAdded(true);
      setSelectedVariantId(null);
    } catch {
      // Toast is shown by the addItemMutation onError handler. Swallow here
      // so the rejection doesn't surface as an unhandled runtime error.
    } finally {
      await delay(400);
      setIsLoading(false);
    }
  };

  const handleIncreaseQuantity = async (variant: IProductVariant) => {
    if (isVariantOutOfStock(variant)) return;

    const cartItem = getVariantCartItem(variant);
    if (!cartItem) return;

    // Check maximum quantity restriction
    if (
      variant.maxQuantityPerCart &&
      cartItem.quantity + 1 > variant.maxQuantityPerCart
    ) {
      return;
    }

    setIsLoading(true);
    try {
      await updateItemQuantity({
        cartId: cart?.id || "",
        itemId: cartItem.id,
        quantity: cartItem.quantity + 1,
        product,
      });
    } catch {
      // Toast handled by mutation onError.
    } finally {
      await delay(400);
      setIsLoading(false);
    }
  };

  const handleDecreaseQuantity = async (variant: IProductVariant) => {
    const cartItem = getVariantCartItem(variant);
    if (!cartItem) return;

    setIsLoading(true);
    try {
      if (cartItem.quantity === 1) {
        await removeItem({
          cartId: cart?.id || "",
          itemId: cartItem.id,
          product,
        });
      } else {
        await updateItemQuantity({
          cartId: cart?.id || "",
          itemId: cartItem.id,
          quantity: cartItem.quantity - 1,
          product,
        });
      }
    } catch {
      // Toast handled by mutation onError.
    } finally {
      await delay(400);
      setIsLoading(false);
    }
  };

  const isSingleVariantOutOfStock =
    product.variants.length === 1 && isVariantOutOfStock(product.variants[0]);
  const areAllVariantsOutOfStock = product.variants.every(isVariantOutOfStock);

  return (
    <div className="group relative shadow-custom-faint py-2 px-4 rounded-primary">
      {discountPercentage && (
        <Badge
          className="absolute top-3 left-3 z-10 text-black rounded-[4px]"
          color="#ffffff"
          style={{ backgroundColor: "#FFE121" }}
          variant="filled"
        >
          save {discountPercentage}% OFF
        </Badge>
      )}

      {/* Variants overlay */}
      {showVariants && (
        <div className="absolute inset-0 bg-white z-20 rounded-lg shadow-sm border">
          <div className="h-full flex flex-col">
            <div className="p-4 flex-1">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-sm">{product.title}</h3>
                <Button
                  variant="subtle"
                  color="gray"
                  size="xs"
                  onClick={() => {
                    setShowVariants(false);
                    setSelectedVariantId(null);
                  }}
                >
                  ✕
                </Button>
              </div>
              <div className="h-[calc(100%-80px)] overflow-y-auto">
                <div className="grid grid-cols-3 gap-2">
                  {product.variants.map((variant) => {
                    const isOutOfStock = isVariantOutOfStock(variant);
                    const isSelected = selectedVariantId === variant.id;
                    return (
                      <div key={variant.id} className="relative">
                        <button
                          onClick={() => {
                            if (!isOutOfStock && !isAdded) {
                              setSelectedVariantId(
                                isSelected ? null : variant.id
                              );
                            }
                          }}
                          disabled={isOutOfStock || isAdded}
                          className={`w-full aspect-square relative rounded-md overflow-hidden border transition-all ${
                            isOutOfStock
                              ? "opacity-50 cursor-not-allowed border-gray-200"
                              : isAdded
                              ? "border-gray-400"
                              : isSelected
                              ? "border-2 border-pink-500"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <ProductImage
                            product={{
                              ...product,
                              images: [
                                variant.thumbnail ||
                                  variant.images?.[0]?.image ||
                                  product.thumbnail ||
                                  product.images[0],
                              ],
                            }}
                            alt={variant.title}
                            width={100}
                            height={100}
                            className="w-full h-full object-cover"
                          />
                          {(isOutOfStock || isAdded) && (
                            <div className="absolute inset-0 flex items-center justify-center bg-white/80">
                              <p className="text-xs font-medium text-gray-600">
                                {isAdded ? "Added" : "Sold out"}
                              </p>
                            </div>
                          )}
                        </button>
                        <p className="text-xs mt-1 line-clamp-2 font-medium text-center truncate">
                          {variant.title}
                        </p>
                        {/* <Text
                          className='line-clamp-2 text-xs font-light text-white'
                          style={{ width: 140 }}
                        >
                          {variant.title}
                        </Text> */}
                        <p className="text-xs text-center text-gray-600">
                          Rs. {toRupees(variant.currentPrice)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="border-t flex overflow-hidden">
              <Button
                variant="light"
                color="gray"
                fullWidth
                size="xs"
                className="rounded-none text-xs font-medium"
                onClick={() => {
                  setShowVariants(false);
                  setSelectedVariantId(null);
                }}
              >
                Cancel
              </Button>
              <Button
                color="pink"
                fullWidth
                size="xs"
                className="rounded-none text-xs font-medium"
                onClick={() =>
                  selectedVariantId &&
                  handleAddToCart(
                    product.variants.find((v) => v.id === selectedVariantId)!
                  )
                }
                disabled={Boolean(
                  !selectedVariantId ||
                    isAdded ||
                    (selectedVariantId &&
                      isVariantOutOfStock(
                        product.variants.find(
                          (v) => v.id === selectedVariantId
                        )!
                      ))
                )}
              >
                {isAdded ? "Added" : "Add to Cart"}
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="relative h-[260.66px]">
        <Link href={`/product/${product?.handle}`} target="_blank">
          <ProductImage
            className="w-full h-full"
            product={product}
            alt={product?.title as string}
            width={476}
            height={636}
          />
        </Link>

        <ActionIcon
          variant="subtle"
          radius="xl"
          loading={isAddingToWishList || isRemovingFromWishList}
          onClick={handleHeartClick}
          className="absolute top-2 right-2 z-10 "
        >
          {isProductInWishList ? <HiHeart /> : <HiOutlineHeart />}
        </ActionIcon>
      </div>

      <Link href={`/product/${product?.handle}`} target="_blank">
        <p
          className="text-sm group-hover:underline font-semibold line-clamp-2 leading-snug h-[40px]"
          style={{ margin: "12px 0 10px 0" }}
        >
          {product?.title}
        </p>
        {/* <p className='text-sm'>{product?.variants?.length} variants</p> */}
        <div className="flex items-center gap-1">
          <Rating
            readOnly
            size="xs"
            color="yellow"
            value={Number(product?.averageRating || 0)}
            fractions={2}
          />
          <p className="text-xs">
            {product?.averageRating?.toFixed(1)}
            {(product?.reviewsCount || 0) > 0 &&
              ((product?.reviewsCount || 0) > 999 ? (
                <span className="text-gray-500">
                  {" "}
                  ({((product?.reviewsCount || 0) / 1000).toFixed(1)})K
                </span>
              ) : (
                <span className="text-gray-500">
                  {" "}
                  ({product?.reviewsCount})
                </span>
              ))}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {!priceRange ? (
            <>
              <p className="font-bold">
                Rs. {toRupees(firstVariant?.currentPrice)}
              </p>
              {discountPercentage && firstVariant?.originalPrice && (
                <p className="text-gray-500 line-through">
                  Rs. {toRupees(firstVariant.originalPrice)}
                </p>
              )}
            </>
          ) : (
            <p className="font-bold">
              Rs. {priceRange.min} - Rs. {priceRange.max}
            </p>
          )}
        </div>
      </Link>

      {/* <div className='flex gap-2 mt-3 lg:hidden'>
        <ActionIcon
          variant='light'
          radius='md'
          size='lg'
          loading={isAddingToWishList || isRemovingFromWishList}
          onClick={handleHeartClick}
          className='w-[20px] h-[30px]'
          color={isProductInWishList ? "pink" : "gray"}
        >
          {isProductInWishList ? (
            <HiHeart className='text-primary' />
          ) : (
            <HiOutlineHeart className='text-primary' />
          )}
        </ActionIcon>

        {product.variants.length === 1 ? (
          <>
            {getVariantCartQuantity(product.variants[0]) > 0 ? (
              <Group className='w-full mt-2 pointer-events-auto text-primaryy rounded-md flex justify-between items-center h-[33px]'>
                <ActionIcon
                  variant='transparent'
                  color='white'
                  className='h-full aspect-square flex items-center justify-center'
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    if (!isLoading) {
                      handleDecreaseQuantity(product.variants[0])
                    }
                  }}
                  disabled={isLoading}
                >
                  <HiMinus className='w-4 h-4' />
                </ActionIcon>
                <span className='text-white font-medium flex-1 text-center'>
                  {getVariantCartQuantity(product.variants[0])}
                </span>
                <Tooltip
                  label={getIncrementTooltip(product.variants[0])}
                  disabled={!getIncrementTooltip(product.variants[0])}
                  position="top"
                  withArrow
                >
                  <ActionIcon
                    variant='transparent'
                    color='white'
                    className='h-full aspect-square flex items-center justify-center'
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      if (
                        !isLoading &&
                        !isVariantOutOfStock(product.variants[0])
                      ) {
                        handleIncreaseQuantity(product.variants[0])
                      }
                    }}
                    loading={isLoading}
                    disabled={Boolean(isVariantOutOfStock(product.variants[0]) || !canIncreaseQuantity(product.variants[0]))}
                  >
                    <HiPlus className='w-4 h-4' />
                  </ActionIcon>
                </Tooltip>
              </Group>
            ) : (
              <Button
                color={isSingleVariantOutOfStock ? "gray" : "pink"}
                variant={isSingleVariantOutOfStock ? "light" : "filled"}
                className='w-full mt-2'
                radius='md'
                disabled={Boolean(isSingleVariantOutOfStock || !canAddToCart(product.variants[0])) || isLoading}
                loading={isLoading}
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  if (!isLoading && !isSingleVariantOutOfStock && canAddToCart(product.variants[0])) {
                    handleAddToCart(product.variants[0])
                  }
                }}
              >
                {isSingleVariantOutOfStock ? "Sold out" : "Add to Cart"}
              </Button>
            )}
          </>
        ) : areAllVariantsOutOfStock ? (
          <Button color='gray' variant='light' className='w-full' disabled>
            Sold out
          </Button>
        ) : (
          <Button
            color='pink'
            className='w-full'
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setShowVariants(true)
            }}
          >
            Preview Variants
          </Button>
        )}
      </div> */}

      <div
        className={cn("items-end justify-center py-4 pointer-events-none flex")}
      >
        {product.variants.length === 1 ? (
          <>
            {getVariantCartQuantity(product.variants[0]) > 0 ? (
              <Group className="w-[90%] mx-auto pointer-events-auto bg-white text-primary border border-primary rounded-[8px] flex justify-between items-center h-[36px]">
                <ActionIcon
                  variant="transparent"
                  color="primary"
                  className="h-full aspect-square flex items-center justify-center"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!isLoading) {
                      handleDecreaseQuantity(product.variants[0]);
                    }
                  }}
                  loading={isLoading}
                  disabled={isLoading}
                >
                  <HiMinus className="w-4 h-4" />
                </ActionIcon>

                <span className="text-black font-medium flex-1 text-center">
                  {getVariantCartQuantity(product.variants[0])}
                </span>

                <Tooltip
                  label={getIncrementTooltip(product.variants[0])}
                  disabled={!getIncrementTooltip(product.variants[0])}
                  position="top"
                  withArrow
                >
                  <ActionIcon
                    variant="transparent"
                    color="primary"
                    className="h-full aspect-square flex items-center justify-center"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (
                        !isLoading &&
                        !isVariantOutOfStock(product.variants[0])
                      ) {
                        handleIncreaseQuantity(product.variants[0]);
                      }
                    }}
                    loading={isLoading}
                    disabled={
                      isLoading ||
                      isVariantOutOfStock(product.variants[0]) ||
                      !canIncreaseQuantity(product.variants[0])
                    }
                  >
                    <HiPlus className="w-4 h-4" />
                  </ActionIcon>
                </Tooltip>
              </Group>
            ) : (
              <Button
                variant="outline"
                className={`w-[90%] mx-auto pointer-events-auto border   transition ${
                  isSingleVariantOutOfStock
                    ? "pointer-events-none bg-gray "
                    : "text-primary hover:bg-primary hover:text-white  border-primary  bg-white"
                }`}
                disabled={Boolean(
                  isSingleVariantOutOfStock ||
                    !canAddToCart(product.variants[0])
                )}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (
                    !isLoading &&
                    !isSingleVariantOutOfStock &&
                    canAddToCart(product.variants[0])
                  ) {
                    handleAddToCart(product.variants[0]);
                  }
                }}
              >
                {isSingleVariantOutOfStock ? "Sold out" : "Add to Bag"}
              </Button>
            )}
          </>
        ) : areAllVariantsOutOfStock ? (
          <Button
            // color='gray'
            variant="filled"
            className="w-[90%] mx-auto pointer-events-auto"
            // disabled
          >
            Sold out
          </Button>
        ) : (
          <Button
            color="white"
            className="w-[90%] mx-auto pointer-events-auto"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setShowVariants(true);
            }}
          >
            Preview Variants
          </Button>
        )}
      </div>
    </div>
  );
};

export default SearchCard;
