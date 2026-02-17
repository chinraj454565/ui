// "use client";

// import SearchCard from "@/modules/search/components/search-card";
// import SearchCardLoader from "@/modules/search/components/search-card-loader";
// import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";

// interface ProductCardDesignProps {
//   slug: string;
// }

// const ProductCardDesign = ({ slug }: ProductCardDesignProps) => {
//   const { data, isLoading } = useDynamicProductListing(slug);

//   const products = data?.data?.data?.products?.slice(0, 3) || [];
//   const title = data?.data?.data?.listing?.title || "Most Loved This Week";

//   if (isLoading) {
//     return (
//       <div className="flex justify-center py-10">
//         <SearchCardLoader />
//       </div>
//     );
//   }

//   if (!products.length) return null;

//   return (
//     <div
//       className="mx-auto flex flex-col items-center pt-8"
//       style={{
//         width: "1240px",
//         height: "654px",
//         background: "#F6E4E8",
//         borderRadius: "8px",
//       }}
//     >
//       {/* Title */}
//       <h2 className="font-dmSans font-semibold text-[26px] leading-[1] tracking-normal mb-10 w-full text-left pl-[80px]">
//         {title}
//       </h2>

//       {/* 3 Centered Cards */}
//       <div className="flex justify-center gap-12">
//         {products.map((product) => (
//           <div
//             key={product.id}
//             className="bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] rounded-xl overflow-hidden"
//             style={{ width: "270px", borderRadius: "14px" }}
//           >
//             <SearchCard product={product} />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProductCardDesign;


"use client";

import { useState, useMemo } from "react";
import SearchCard from "@/modules/search/components/search-card";
import SearchCardLoader from "@/modules/search/components/search-card-loader";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
import { default as DSwiper } from "swiper";

interface ProductCardDesignProps {
  slug: string;
}

const ProductCardDesign = ({ slug }: ProductCardDesignProps) => {
  const { data, isLoading } = useDynamicProductListing(slug);
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  // --- get raw products
  const rawProducts = data?.data?.data?.products || [];

  // --- sort by latest updated (IMPORTANT)
  const sortedProducts = useMemo(() => {
    return [...rawProducts].sort(
      (a: any, b: any) =>
        new Date(b.updatedAt || b.createdAt).getTime() -
        new Date(a.updatedAt || a.createdAt).getTime()
    );
  }, [rawProducts]);

  // mobile & desktop sets
  const mobileProducts = sortedProducts.slice(0, 6);
  const desktopProducts = sortedProducts.slice(0, 3);

  const title = data?.data?.data?.listing?.title || "Most Loved This Week";

  if (!sortedProducts.length && !isLoading) return null;

  return (
    <section className="w-full bg-[#F6E4E8] rounded-lg py-10 sm:py-12 md:py-14 lg:py-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">

        {/* Title */}
        <h2 className="
          font-dmSans font-semibold
          text-lg sm:text-xl md:text-2xl lg:text-[26px]
          mb-6 md:mb-10
        ">
          {title}
        </h2>

        {/* ================= MOBILE / TABLET SWIPER ================= */}
        <div className="lg:hidden">
          <CustomSwiper
            id={`product-card-${slug}`}
            swiperOptions={{
              onSwiper: (swiper) => setSwiper(swiper),
              spaceBetween: 12,
              slidesPerView: 1.2,
            }}
            swiperSlideProps={{
              className: "!w-[230px] py-2",
            }}
          >
            {isLoading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <SearchCardLoader key={index} />
                ))
              : mobileProducts.map((product: any) => (
                  <div
                    key={product.id}
                    className="bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] rounded-xl overflow-hidden"
                  >
                    <SearchCard product={product} />
                  </div>
                ))}
          </CustomSwiper>
        </div>

        {/* ================= DESKTOP GRID ================= */}
        <div className="
          hidden lg:grid
          grid-cols-3
          gap-8 xl:gap-12
          justify-items-center
        ">
          {isLoading
            ? Array.from({ length: 3 }).map((_, index) => (
                <SearchCardLoader key={index} />
              ))
            : desktopProducts.map((product: any) => (
                <div
                  key={product.id}
                  className="
                    w-full max-w-[280px]
                    bg-white
                    shadow-[0_4px_20px_rgba(0,0,0,0.08)]
                    rounded-xl overflow-hidden
                  "
                >
                  <SearchCard product={product} />
                </div>
              ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCardDesign;
