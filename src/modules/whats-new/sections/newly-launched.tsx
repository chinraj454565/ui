// "use client";

// import CustomSwiper from "@/modules/common/components/custom-swiper";
// import SectionHeading from "@/modules/landing/components/section-heading";
// import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
// import { FC } from "react";
// import { Rating } from "@mantine/core";
// import Link from "next/link";
// import OImage from "@/modules/common/components/o-image";
// import { buttonColors } from "@/components/data/bg-color";
// import ProductCardLoader from "@/modules/common/components/product-card/product-card-loader";

// interface NewlyLaunchedProps {
//   disabled?: "enable" | "disable";
// }

// const NewlyLaunched: FC<NewlyLaunchedProps> = ({ disabled = "enable" }) => {
//   const { data, isLoading } = useDynamicLink({
//     slug: "web-whats-new-above-new-trending-picks",
//   });

//   const dynamicData = data?.data;
//   const links = dynamicData?.links || [];

//   return (
//     <div className="container pb-4 my-10 mb-10">
//       <div className="rounded-lg">
//         <div className="flex justify-between items-center">
//           <SectionHeading title={dynamicData?.title || "Newly Launched"} />
//         </div>

//         <div className="flex flex-col md:flex-row h-auto md:h-[400px]">
//           <div className="flex-1 w-full bg-white md:h-[410px] pb-3 h-auto max-h-[500px] lg:max-h-[450px]">
//             <CustomSwiper
//               className="bg-white"
//               swiperSlideProps={{
//                 className: "w-[245px] py-2 px-1 !mr-3",
//               }}
//               id="newly-launched"
//               swiperOptions={{
//                 spaceBetween: 12,
//               }}
//             >
//              {isLoading
//                 ? Array.from({ length: 10 }).map((_, index) => (
//                     <ProductCardLoader key={index} />
//                   ))
//                 : links.map((item, index) => {
//                     const bgColor = buttonColors[index % buttonColors.length];

//                     // Map dynamic link data into product-like structure
//                     const product = {
//                       title: item.text || "New Product",
//                       thumbnail:
//                         item.image ||
//                         "https://via.placeholder.com/300x300.png?text=Product",
//                       handle: item.url || "https://www.beautybarn.in", // fallback URL
//                       averageRating:
//                         Number(item.metadata?.averageRating) || 4.5,
//                       reviewsCount: Number(item.metadata?.reviewsCount) || 10,
//                       currentPrice: Number(item.metadata?.currentPrice) || 999,
//                       originalPrice:
//                         Number(item.metadata?.originalPrice) || 1299,
//                        lessQuanity: item.metadata?.lessQuanity || "30ml", 
//                       highQuanity: item.metadata?.highQuanity,
//                     };

//                     const discount =
//                       product.originalPrice > product.currentPrice
//                         ? Math.round(
//                             ((product.originalPrice - product.currentPrice) /
//                               product.originalPrice) *
//                               100
//                           )
//                         : null;

//                     return (
//                       <Link
//                         href={product.handle}
//                         key={index}
//                         target="_blank"
//                         className="py-3 block"
//                       >
//                         <div className="w-[245px] bg-white rounded-primary relative shadow-[0_0_20px_rgba(0,0,0,0.1)]">
//                           {/* Image resized to match your design */}
//                           <div className="flex justify-center items-center pt-4">
//                             <OImage
//                               src={product.thumbnail}
//                               alt={product.title}
//                               width={126}
//                               height={136}
//                               className="w-[126px] h-[136px] object-contain rounded-t-lg mt-5"
//                               notModal
//                             />
//                           </div>

//                           {discount && (
//                             <div className="absolute top-2 left-2 bg-[#FFE121] py-0.5 text-xs text-black px-1 rounded">
//                               Save {discount}% off
//                             </div>
//                           )}

//                           <div className="p-4">
//                             <h3 className="font-semibold h-[2lh] line-clamp-2 mt-6">
//                               {product.title}
//                             </h3>
//                             <div className="flex items-center gap-1 my-2">
//                               <Rating
//                                 value={product.averageRating}
//                                 size="xs"
//                                 fractions={2}
//                                 readOnly
//                               />
//                               <span className="text-xs text-gray-500 font-medium">
//                                 {product.averageRating.toFixed(1)} (
//                                 {product.reviewsCount})
//                               </span>
//                             </div>

//                             {/* START: VOLUME/SIZE SELECTOR SECTION */}
//                             <div className="flex items-center gap-2 mt-4">
//                               {product.lessQuanity && !product.highQuanity && (
//                                 // Only less quantity available → show as selected
//                                 <button className="h-[26px] px-3 bg-[#F6E4E8] text-[#962E3C] font-semibold text-sm rounded-full flex items-center justify-center min-w-[67px]">
//                                   {product.lessQuanity}
//                                 </button>
//                               )}

//                               {product.highQuanity && !product.lessQuanity && (
//                                 // Only high quantity available → show as selected
//                                 <button className="h-[26px] px-3 bg-[#F6E4E8] text-[#962E3C] font-semibold text-sm rounded-full flex items-center justify-center min-w-[67px]">
//                                   {product.highQuanity}
//                                 </button>
//                               )}

//                               {product.lessQuanity && product.highQuanity && (
//                                 // Both available → show both (selected + unselected)
//                                 <>
//                                   <button className="h-[26px] px-3 bg-[#F6E4E8] text-[#962E3C] font-semibold text-sm rounded-full flex items-center justify-center min-w-[67px]">
//                                     {product.lessQuanity}
//                                   </button>
//                                   <button className="h-[26px] px-3 bg-white text-gray-600 font-medium text-sm rounded-full border border-gray-400 flex items-center justify-center min-w-[67px]">
//                                     {product.highQuanity}
//                                   </button>
//                                 </>
//                               )}
//                             </div>

//                             {/* END: VOLUME/SIZE SELECTOR SECTION */}

//                             <div className="flex items-center gap-2 pb-3 pt-2 mt-2">
//                               <p className="font-bold text-lg">
//                                 ₹ {Math.floor(product.currentPrice)}
//                               </p>
//                               {discount && (
//                                 <p className="text-gray-500 line-through">
//                                   ₹ {Math.floor(product.originalPrice)}
//                                 </p>
//                               )}
//                             </div>
//                           </div>

//                           <button
//                             className="w-full font-bold text-sm py-3 rounded-b-primary transition-colors duration-300"
//                             style={{
//                               backgroundColor: bgColor,
//                               color: "#962E3C", // normal text color (you can adjust)
//                             }}
//                             onMouseEnter={(e) => {
//                               e.currentTarget.style.backgroundColor = "#962E3C";
//                               e.currentTarget.style.color = "white";
//                             }}
//                             onMouseLeave={(e) => {
//                               e.currentTarget.style.backgroundColor = bgColor;
//                               e.currentTarget.style.color = "#962E3C";
//                             }}
//                           >
//                             Add to Bag
//                           </button>
//                         </div>
//                       </Link>
//                     );
//                   })}
//             </CustomSwiper>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NewlyLaunched;


"use client";

import { FC, useState } from "react";
import { buttonColors } from "@/components/data/bg-color";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import SectionHeading from "@/modules/landing/components/section-heading";
import ProductCard from "@/modules/common/components/product-card/product-card";
import ProductCardLoader from "@/modules/common/components/product-card/product-card-loader";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
import { default as DSwiper } from "swiper";

interface NewlyLaunchedProps {
  disabled?: "enable" | "disable";
}

const NewlyLaunched: FC<NewlyLaunchedProps> = ({ disabled = "enable" }) => {
  const slug = "web-whats-new-newly-launched";
  const { data, isLoading } = useDynamicProductListing(slug);
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  const products = data?.data?.data?.products || [];
  const listingTitle = data?.data?.data?.listing?.title || "Newly Launched";

  return (
    <div className="container py-4 my-5">
      <div className="rounded-lg">
        {/* Section Header */}
        <div className="flex justify-between items-center">
          <SectionHeading title={listingTitle} />
        </div>

        {/* Product Carousel */}
        <div className="flex flex-col md:flex-row h-auto md:h-[410px]">
          <div className="flex-1 w-full bg-white md:h-[410px] pb-3 h-auto max-h-[500px] lg:max-h-[450px] w-[180px] md:w-[199px]">
            <CustomSwiper
              className="bg-white"
              swiperSlideProps={{
                className: "w-[245px] py-2 px-1 !mr-3",
              }}
              id="newly-launched"
              swiperOptions={{
                controller: { control: swiper },
                onSwiper: (swiper) => setSwiper(swiper),
                spaceBetween: 12,
              }}
            >
              {isLoading
                ? Array.from({ length: 10 }).map((_, index) => (
                    <ProductCardLoader key={index} />
                  ))
                : products.map((product: any, index: number) => {
                    const bgColor = buttonColors[index % buttonColors.length];
                    return (
                      <ProductCard
                        key={index}
                        product={product}
                        bgColor={bgColor}
                        heightClass="h-[200px]"
                      />
                    );
                  })}
            </CustomSwiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewlyLaunched;
