"use client";

import Link from "next/link";
import OImage from "@/modules/common/components/o-image";
import { useCartFbt } from "../queries/use-cart-fbt";

const toRupees = (paise: number | null | undefined) =>
  Math.floor((paise ?? 0) / 100);

const CartFrequentlyBoughtTogether = () => {
  const { data, isLoading } = useCartFbt(4);

  const products = data?.data?.data?.products ?? [];

  if (isLoading) {
    return <div className="h-6 w-64 bg-gray-200 rounded animate-pulse" />;
  }

  if (!products.length) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">Frequently Bought Together</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/product/${product.slug}`}
            className="border rounded-lg p-3 flex gap-3 hover:shadow-sm transition"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-md overflow-hidden">
              {product.thumbnail && (
                <OImage
                  src={product.thumbnail}
                  alt={product.title}
                  width={160}
                  height={160}
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            <div className="flex-1">
              <p className="font-semibold line-clamp-2">{product.title}</p>

              <p className="mt-2 font-bold">
                Rs. {toRupees(product.priceStart)}
              </p>

              {!product.inStock && (
                <p className="text-sm text-gray-500 mt-1">Out of Stock</p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CartFrequentlyBoughtTogether;
