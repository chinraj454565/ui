import { useCart } from "@/modules/cart/providers/CartProvider";
import { useOutOfStock } from "@/modules/product/lib/stock";
import { IProduct } from "@/modules/types/product";
import { IProductReview } from "@/modules/types/product-review";
import { ActionIcon, Rating, Tooltip } from "@mantine/core";
import Link from "next/link";
import { useCallback, useMemo, useState, useId } from "react";
import { HiMinus, HiPlus } from "react-icons/hi2";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import OImage from "../o-image";
import WishlistButton from "../product-card/wishlist-button";
import BuyNow from "@/modules/product/components/buy-now";

interface ProductHorizontalCardWithReviewProps {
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

const ProductHorizontalCardWithReview = ({
  product,
  bgColor,
}: ProductHorizontalCardWithReviewProps) => {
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

      if (!cartItem || isLoading) return;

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

  // Get first 3 reviews for the swiper
  const displayReviews = useMemo(() => {
    return product.reviews?.slice(0, 3) || [];
  }, [product.reviews]);

  // Generate unique ID for swiper navigation
  const uniqueId = useId();
  const swiperId = `review-swiper-${uniqueId.replace(/:/g, "-")}`;
  const nextElClass = `review-swiper-next-${swiperId}`;
  const prevElClass = `review-swiper-prev-${swiperId}`;

  return (
    <Link
      href={`/product/${product.handle}`}
      target="_blank"
      className="py-3 px-1 block "
    >
      <div className="border-2 w-full border-gray-200 rounded-md shadow-[0_0_20px_rgba(0,0,0,0.1)]">
        <div className="w-full  bg-white flex flex-row items-center rounded-t-md relative  ">
          <OImage
            src={product.thumbnail || ""}
            alt={product.title}
            width={300}
            height={300}
            className="w-[110px] h-[110px] object-cover rounded-tr-lg rounded-br-lg me-1"
            fit="fill"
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
        {/* Reviews Section */}
        {displayReviews.length > 0 && (
          <div className="px-4 py-3 border-t border-gray-100">
            <div className="relative">
              <Swiper
                modules={[Navigation]}
                id={swiperId}
                navigation={{
                  nextEl: `.${nextElClass}`,
                  prevEl: `.${prevElClass}`,
                }}
                slidesPerView={1}
                spaceBetween={12}
                className="review-swiper"
              >
                {displayReviews.map((review, index) => (
                  <SwiperSlide key={review.id || index}>
                    <div className="flex items-start gap-3 py-2">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-gray-600">
                            {(review.customer?.firstName ||
                              review.firstName ||
                              "A")[0].toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="font-semibold">
                          {review.customer?.firstName || review.firstName}{" "}
                          {review.customer?.lastName || review.lastName}
                        </span>
                        <div className="flex items-center gap-2 mb-1">
                          <Rating
                            value={review.rating}
                            fractions={2}
                            size="xs"
                            readOnly
                          />
                        </div>
                        <p className="text-sm text-gray-700 h-[2lh] line-clamp-2 leading-relaxed">
                          {review.comment || review.title || "Great product!"}
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Navigation buttons - only show if more than 1 review */}
              {displayReviews.length > 1 && (
                <>
                  <div
                    className={`${nextElClass} absolute top-1/2 -translate-y-1/2 right-0 z-10 w-6 h-6 bg-white shadow-md rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-50`}
                  >
                    <LuChevronRight className="w-3 h-3 text-gray-600" />
                  </div>
                  <div
                    className={`${prevElClass} absolute top-1/2 -translate-y-1/2 left-0 z-10 w-6 h-6 bg-white shadow-md rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-50`}
                  >
                    <LuChevronLeft className="w-3 h-3 text-gray-600" />
                  </div>
                </>
              )}
            </div>
          </div>
        )}
        {isOutOfStock ? (
          <button
            className="w-full bg-gray-100 text-gray-500 cursor-not-allowed font-bold text-sm py-3 rounded-md"
            disabled
          >
            Out of Stock
          </button>
        ) : currentQuantity > 0 ? (
          <div className="flex">
            <div className="flex items-center h-[44px] bg-[#FDF4DD] w-full rounded-b-md">
              <ActionIcon
                variant="transparent"
                color="primary"
                className="h-full aspect-square flex items-center justify-center"
                onClick={handleDecreaseQuantity}
                loading={isLoading}
                disabled={isLoading || currentQuantity == 0}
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
              className="bg-[#FDF4DD] text-primary hover:bg-primary hover:text-white transition-colors w-full font-bold text-sm py-3 rounded-b-md"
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

export default ProductHorizontalCardWithReview;
