import { cn } from "@/libs/cn";
import { useSession } from "@/modules/auth/queries/use-session";
import { useAuthModalStore } from "@/modules/auth/store";
import { useCart } from "@/modules/cart/providers/CartProvider";
import ProductImage from "@/modules/product/components/product-image";
import { IProduct } from "@/modules/types/product";
import { useAddToWishList } from "@/modules/wish-list/mutations/use-add-to-wish-list";
import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list";
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list";
import { ActionIcon, Button, Rating } from "@mantine/core";
import Link from "next/link";
import { useCallback, useMemo, useState, type FC } from "react";
import { HiHeart, HiOutlineHeart } from "react-icons/hi2";

interface SearchCardProps {
  product: IProduct;
  bgColor?: string;
}

const HorizontalSearchCard: FC<SearchCardProps> = ({ product, bgColor }) => {
  const { isAuthenticated } = useSession();
  const { setCurrentView } = useAuthModalStore();
  const { addItemToCart, cart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const firstVariant = useMemo(() => product.variants[0], [product.variants]);
  const currentPrice = useMemo(
    () => firstVariant?.currentPrice,
    [firstVariant]
  );
  const originalPrice = useMemo(
    () => firstVariant?.originalPrice,
    [firstVariant]
  );

  const { data: isProductInWishList } = useIsProductInWishList(
    firstVariant?.id
  );
  const { mutate: addToWishList } = useAddToWishList();
  const { mutate: removeFromWishList } = useRemoveFromWishList();

  const isOutOfStock = useMemo(() => {
    return (
      firstVariant?.inventoryQuantity === null ||
      firstVariant?.inventoryQuantity === undefined ||
      firstVariant?.inventoryQuantity <= 0
    );
  }, [firstVariant?.inventoryQuantity]);

  const calculateDiscount = useCallback(
    (current?: number, original?: number) => {
      if (!current || !original || current >= original) return null;
      return Math.round(((original - current) / original) * 100);
    },
    []
  );

  const discountPercentage = useMemo(
    () => calculateDiscount(currentPrice, originalPrice),
    [calculateDiscount, currentPrice, originalPrice]
  );

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      setCurrentView("sign-in-email");
      return;
    }
    if (isProductInWishList) {
      removeFromWishList(firstVariant?.id);
    } else {
      addToWishList(firstVariant?.id);
    }
  };

  // Check if adding to cart would violate quantity restrictions
  const canAddToCart = useMemo(() => {
    if (!firstVariant) return false;

    const cartItem = cart?.lineItems?.find(
      (item) => item.variantId === firstVariant.id
    );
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
  }, [firstVariant, cart?.lineItems]);

  const handleAddToCart = () => {
    if (!firstVariant || isOutOfStock || !canAddToCart) return;
    addItemToCart({
      cartId: cart?.id || "",
      productId: product.id,
      variantId: firstVariant.id,
      quantity: 1,
      type: "PRODUCT",
      product: product,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1000);
  };

  return (
    <div className="border rounded-lg  overflow-hidden w-full max-w-[340px] bg-white">
      <div className="flex">
        <Link
          href={`/product/${product?.handle}`}
          className="flex-shrink-0 w-28 p-2"
        >
          <ProductImage
            className="w-full h-full object-contain"
            product={product}
            alt={product?.title as string}
            width={112}
            height={112}
          />
        </Link>

        <div className="flex flex-col justify-between p-3 flex-grow">
          <div>
            <div className="flex justify-between items-start">
              <Link href={`/product/${product?.handle}`}>
                <p className="text-sm font-semibold line-clamp-2 leading-tight mb-1">
                  {product?.title}
                </p>
              </Link>
            </div>

            <div className="flex items-center gap-1 mb-1 whitespace-nowrap">
              <Rating
                readOnly
                size="xs"
                color="pink"
                value={Number(product?.averageRating || 0)}
                fractions={2}
              />
              <p className="text-xs text-gray-500">
                {product?.averageRating?.toFixed(1)} (
                {product?.reviews?.length || 0})
              </p>
            </div>

            <div className="flex items-center gap-2 mb-2">
              <p className="font-bold text-sm">
                ₹{Math.floor(currentPrice || 0)}
              </p>
              {originalPrice &&
                currentPrice &&
                originalPrice > currentPrice && (
                  <p className="text-xs text-gray-400 line-through">
                    ₹{Math.floor(originalPrice)}
                  </p>
                )}
              <ActionIcon
                radius="xl"
                onClick={handleHeartClick}
                size="md"
                className="bg-white shadow-md hover:bg-white active:bg-white focus:bg-white transition-transform duration-200 hover:scale-105 ms-auto"
                styles={{
                  root: {
                    backgroundColor: "white",
                  },
                }}
              >
                {isProductInWishList ? (
                  <HiHeart className="text-pink-500 text-base" />
                ) : (
                  <HiOutlineHeart className="text-black text-base" />
                )}
              </ActionIcon>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        <Button
          className="text-sm font-medium w-full py-1 rounded-none"
          style={{
            backgroundColor: "#FFF7EC", // Light yellow like in your image
          }}
          variant="light"
          color={isOutOfStock || isAdded ? "gray" : "orange"}
          disabled={isOutOfStock || isAdded || !canAddToCart}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleAddToCart();
          }}
        >
          {isOutOfStock ? "Sold Out" : isAdded ? "Added" : "Add to Cart"}
        </Button>

        {/* <Button
          className='text-sm font-medium w-1/2 py-1 rounded-none'
          style={{
            backgroundColor: "#FFF2F2",
          }}
          variant='light'
          color='pink'
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
          }}
        >
          Buy Now
        </Button> */}
      </div>
    </div>
  );
};

export default HorizontalSearchCard;
