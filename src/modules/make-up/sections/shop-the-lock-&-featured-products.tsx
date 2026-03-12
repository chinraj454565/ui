"use client";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import Image from "next/image";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton"; // ← your loader
import ShopTheLookSection from "../components/shop-the-look";
import FeaturedProductsSection from "../components/featured-products";

export default function ShopTheLockFeaturedProductsSection() {
  const { data, isLoading } = useDynamicLink({
    slug: "web-make-up-below-trendings-products",
  });

  // Show only cards where order = 0,1,2
  const cards = (data?.data?.links || []).filter(
    (card: any) => card.order === 0 || card.order === 1 || card.order === 2
  );

  return (
    <div className="max-w-[1240px] mx-auto mt-6 mb-5">
      <div className="bg-[#FCE1D3] rounded-[10px] p-6">
        <ShopTheLookSection />
        <FeaturedProductsSection />
      </div>
    </div>
  );
}
