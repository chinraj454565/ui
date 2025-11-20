import { useCart } from "@/modules/cart/providers/CartProvider";
import { useOutOfStock } from "@/modules/product/lib/stock";
import { IProduct } from "@/modules/types/product";
import { ActionIcon, Rating, Tooltip } from "@mantine/core";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { HiMinus, HiPlus } from "react-icons/hi2";
import OImage from "../o-image";
import WishlistButton from "../product-card/wishlist-button";
import BuyNow from "@/modules/product/components/buy-now";

interface ProductHorizontalCardProps {
  product: IProduct;
  bgColor?: string;
}

const calculateDiscount = (
  currentPrice?: number,
  originalPrice?: number
): number | null => {
  if (!currentPrice || !originalPrice || currentPrice >= originalPrice)
    return null;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};

const ProductHorizontalCard = ({
  product,
  bgColor,
}: ProductHorizontalCardProps) => {
  const firstVariant = useMemo(() => product.variants[0], [product.variants]);
  const { cart, addItemToCart, updateItemQuantity } = useCart();
  const [isLoading, setIsLoading] = useState(false);

  const discountPercentage = useMemo(
    () =>
      calculateDiscount(
        firstVariant?.currentPrice,
        firstVariant?.originalPrice
      ),
    [firstVariant?.currentPrice, firstVariant?.originalPrice]
  );

  // Check if product is out of stock
  const isOutOfStock = useOutOfStock(firstVariant);

  // Get current quantity in cart
  const cartItem = useMemo(() => {
    return cart?.lineItems?.find((item) => item.variantId === firstVariant?.id);
  }, [cart?.lineItems, firstVariant?.id]);

  const currentQuantity = cartItem?.quantity || 0;

  // Check if adding to cart would violate quantity restrictions
  const canAddToCart = useMemo(() => {
    if (!firstVariant) return false;

    const currentCartQuantity = cartItem?.quantity || 0;
    const newTotalQuantity = currentCartQuantity + 1;

    // Check minimum quantity restriction (only when cart is empty for this variant)
    // 0 or null means no restriction
    if (
      firstVariant.minQuantityPerCart &&
      firstVariant.minQuantityPerCart > 0 &&
      currentCartQuantity === 0 &&
      1 < firstVariant.minQuantityPerCart
    ) {
      return false;
    }

    // Check maximum quantity restriction
    // 0 or null means no restriction
    if (
      firstVariant.maxQuantityPerCart &&
      firstVariant.maxQuantityPerCart > 0 &&
      newTotalQuantity > firstVariant.maxQuantityPerCart
    ) {
      return false;
    }

    return true;
  }, [firstVariant, cartItem]);

  // Handle add to cart
  const handleAddToCart = useCallback(
    async (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (isOutOfStock || !firstVariant || isLoading || !canAddToCart) return;

      setIsLoading(true);
      try {
        await addItemToCart({
          productId: product.id,
          variantId: firstVariant.id,
          quantity: 1,
          type: "PRODUCT",
          product: product,
        });
      } catch (error) {
        console.error("Error adding to cart:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [
      isOutOfStock,
      firstVariant,
      isLoading,
      addItemToCart,
      product,
      canAddToCart,
    ]
  );

  // Check if we can increase quantity
  const canIncreaseQuantity = useMemo(() => {
    if (!cartItem || !firstVariant) return false;

    // Check maximum quantity restriction
    // 0 or null means no restriction
    if (
      firstVariant.maxQuantityPerCart &&
      firstVariant.maxQuantityPerCart > 0 &&
      cartItem.quantity + 1 > firstVariant.maxQuantityPerCart
    ) {
      return false;
    }

    return true;
  }, [cartItem, firstVariant]);

  // Get tooltip message for increment button
  const getIncrementTooltip = useCallback(() => {
    if (!cartItem || !firstVariant) return null;

    // Check if at max quantity
    if (
      firstVariant.maxQuantityPerCart &&
      firstVariant.maxQuantityPerCart > 0 &&
      cartItem.quantity >= firstVariant.maxQuantityPerCart
    ) {
      return "Max quantity reached";
    }

    if (isOutOfStock) {
      return "Out of stock";
    }

    return null;
  }, [cartItem, firstVariant, isOutOfStock]);

  // Handle quantity increase
  const handleIncreaseQuantity = useCallback(
    async (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (!cartItem || isLoading || isOutOfStock || !canIncreaseQuantity)
        return;

      setIsLoading(true);
      try {
        await updateItemQuantity({
          cartId: cart?.id || "",
          itemId: cartItem.id,
          quantity: currentQuantity + 1,
          product: product,
        });
      } catch (error) {
        console.error("Error updating quantity:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [
      cartItem,
      isLoading,
      isOutOfStock,
      canIncreaseQuantity,
      updateItemQuantity,
      cart?.id,
      currentQuantity,
      product,
    ]
  );

  // Handle quantity decrease
  const handleDecreaseQuantity = useCallback(
    async (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (!cartItem || isLoading || currentQuantity < 1) return;

      setIsLoading(true);
      try {
        await updateItemQuantity({
          cartId: cart?.id || "",
          itemId: cartItem.id,
          quantity: currentQuantity - 1,
          product: product,
        });
      } catch (error) {
        console.error("Error updating quantity:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [
      cartItem,
      isLoading,
      currentQuantity,
      updateItemQuantity,
      cart?.id,
      product,
    ]
  );

  return (
    <Link
      href={`/product/${product.handle}`}
      target="_blank"
      className="py-3 block  w-full "
    >
      <div className="border border-[#C5C5C5] w-full  rounded-primary ">
        <div className="w-full flex flex-row items-center rounded-md relative  ">
          <OImage
            src={product.thumbnail || ""}
            alt={product.title}
            width={300}
            height={300}
            className="w-[110px] h-[110px] object-cover rounded-tr-lg rounded-br-lg me-1"
            fit="contain"
            notModal
          />
          {/* <div className='absolute top-2 left-2'>
          {discountPercentage && discountPercentage > 0 && (
            <div className='bg-[#FFE121] py-0.5 text-xs text-black px-1 rounded'>
              Save {discountPercentage}% off
            </div>
          )}
        </div> */}
          <WishlistButton
            product={product}
            className="!bottom-2 top-auto !right-2"
          />
          <div className="flex flex-col flex-1">
            <div className="pt-4">
              <h3 className=" font-semibold h-[2lh] line-clamp-2 ">
                {product.title}
              </h3>
              <div className="flex items-center gap-1 my-2">
                <Rating
                  value={product.averageRating || 0}
                  size="sm"
                  fractions={2}
                  readOnly
                />
                <span className="text-xs text-gray-500 font-medium whitespace-nowrap">
                  {Number((product.averageRating || 0).toFixed(1))} (
                  {product.reviewsCount})
                </span>
              </div>
              <div className="flex items-center gap-2 pb-3 pt-2">
                <p className="font-bold ">
                  Rs. {Math.floor(firstVariant?.currentPrice || 0)}
                </p>
                {discountPercentage && firstVariant?.originalPrice && (
                  <p className="text-gray-500 text-sm line-through">
                    Rs. {Math.floor(firstVariant.originalPrice)}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
        {isOutOfStock ? (
          <button
            className="w-full bg-gray-100 text-gray-500 cursor-not-allowed font-bold text-sm py-3 rounded-md"
            disabled
          >
            Out of Stock
          </button>
        ) : currentQuantity > 0 ? (
          <div className="flex">
            <div
              className="flex items-center h-[44px]  w-full rounded-b-[10px]"
              style={{ backgroundColor: bgColor || "#FDF4DD" }}
            >
              <ActionIcon
                variant="transparent"
                color="primary"
                className="h-full aspect-square flex items-center justify-center"
                onClick={handleDecreaseQuantity}
                loading={isLoading}
                disabled={currentQuantity < 1}
              >
                <HiMinus className="w-4 h-4" />
              </ActionIcon>
              <span className="text-primary font-bold flex-1 text-center py-3">
                {currentQuantity}
              </span>
              <Tooltip
                label={getIncrementTooltip()}
                disabled={!getIncrementTooltip()}
                position="top"
                withArrow
              >
                <ActionIcon
                  variant="transparent"
                  color="primary"
                  className="h-full aspect-square flex items-center justify-center"
                  onClick={handleIncreaseQuantity}
                  loading={isLoading}
                  disabled={isLoading || isOutOfStock || !canIncreaseQuantity}
                >
                  <HiPlus className="w-4 h-4" />
                </ActionIcon>
              </Tooltip>
            </div>

            {/* <div className='w-1/2 rounded-br-md overflow-hidden'>
              <BuyNow
                handler={product?.handle ?? ""}
                size='compact-lg'
                className='!bg-[#FCE5EA] text-primary hover:!bg-primary hover:!text-white rounded-none w-full h-[44px]'
              />
            </div> */}
          </div>
        ) : (
          <div className="flex">
            <button
              className="text-primary !hover:bg-primary hover:text-white transition-colors w-full font-bold text-sm py-3 rounded-b-[10px]"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "#962E3C";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  bgColor || "#FDF4DD";
              }}
              style={{ backgroundColor: bgColor || "#FDF4DD" }}
              onClick={handleAddToCart}
              disabled={isLoading || !canAddToCart}
            >
              {isLoading ? "Adding..." : "Add to Cart"}
            </button>

            {/* <div className='w-1/2 rounded-br-md overflow-hidden'>
              <BuyNow
                handler={product?.handle ?? ""}
                size='compact-lg'
                className='!bg-[#FCE5EA] text-primary hover:!bg-primary hover:!text-white rounded-none w-full h-[44px]'
              />
            </div> */}
          </div>
        )}
      </div>
    </Link>
  );
};

export default ProductHorizontalCard;
