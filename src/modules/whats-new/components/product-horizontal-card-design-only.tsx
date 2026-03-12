"use client";

import OImage from "@/modules/common/components/o-image";
import WishlistButton from "@/modules/common/components/product-card/wishlist-button";
import { IProduct } from "@/modules/types/product";
import { Rating } from "@mantine/core";
import Link from "next/link";
import { useMemo } from "react";

interface ProductHorizontalCardDesignOnlyProps {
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

const ProductHorizontalCardDesignOnly = ({
  product,
  bgColor,
}: ProductHorizontalCardDesignOnlyProps) => {
  const firstVariant = useMemo(() => product.variants[0], [product.variants]);

  const discountPercentage = useMemo(
    () =>
      calculateDiscount(
        firstVariant?.currentPrice,
        firstVariant?.originalPrice
      ),
    [firstVariant?.currentPrice, firstVariant?.originalPrice]
  );

  return (
    <Link
      href={`/product/${product.handle}`}
      target="_blank"
      className="py-3 block w-full"
    >
      <div className="border border-[#C5C5C5] w-full rounded-primary">
        <div className="w-full flex flex-row items-center rounded-md relative">
          <OImage
            src={product.thumbnail || ""}
            alt={product.title}
            width={300}
            height={300}
            className="w-[110px] h-[110px] object-cover rounded-tr-lg rounded-br-lg me-1"
            fit="contain"
            notModal
          />

          <WishlistButton
            product={product}
            className="!bottom-2 top-auto !right-2"
          />

          <div className="flex flex-col flex-1">
            <div className="pt-4">
              <h3 className="font-semibold h-[2lh] line-clamp-2">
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
                <p className="font-bold">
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

        <div
          className="text-primary font-bold text-sm py-3 text-center rounded-b-[10px]"
          style={{ backgroundColor: bgColor || "#FDF4DD" }}
        >
          View Product
        </div>
      </div>
    </Link>
  );
};

export default ProductHorizontalCardDesignOnly;
