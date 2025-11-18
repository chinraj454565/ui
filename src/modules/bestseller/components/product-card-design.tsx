"use client";

import SearchCard from "@/modules/search/components/search-card";
import SearchCardLoader from "@/modules/search/components/search-card-loader";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";

interface ProductCardDesignProps {
  slug: string;
}

const ProductCardDesign = ({ slug }: ProductCardDesignProps) => {
  const { data, isLoading } = useDynamicProductListing(slug);

  const products = data?.data?.data?.products?.slice(0, 3) || [];
  const title = data?.data?.data?.listing?.title || "Most Loved This Week";

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <SearchCardLoader />
      </div>
    );
  }

  if (!products.length) return null;

  return (
    <div
      className="mx-auto flex flex-col items-center pt-8"
      style={{
        width: "1240px",
        height: "654px",
        background: "#F6E4E8",
        borderRadius: "8px",
      }}
    >
      {/* Title */}
      <h2 className="font-dmSans font-semibold text-[26px] leading-[1] tracking-normal mb-10 w-full text-left pl-[80px]">
        {title}
      </h2>

      {/* 3 Centered Cards */}
      <div className="flex justify-center gap-12">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] rounded-xl overflow-hidden"
            style={{ width: "270px", borderRadius: "14px" }}
          >
            <SearchCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCardDesign;
