// "use client";

// import CustomSwiper from "@/modules/common/components/custom-swiper";
// import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";
// import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
// import { Rating } from "@mantine/core";
// import Image from "next/image";
// import Link from "next/link";
// import { useState } from "react";
// import { default as DSwiper } from "swiper";
// import { SwiperSlide } from "swiper/react";

// interface WhatsNewOnSocialSectionProps {
//   slug: string;
//   showTitle?: boolean;
//   showQuantity?: boolean;
//   containerClassName?: string;
//   cardWidth?: number;
//   cardHeight?: number;
// }

// export default function WhatsNewOnSocialSection({
//   slug,
//   showTitle = true,
//   showQuantity = true,
//   containerClassName = "",
//   cardWidth = 270,
//   cardHeight = 446,
// }: WhatsNewOnSocialSectionProps) {
//   const [swiper, setSwiper] = useState<DSwiper | null>(null);
//   const { data, isLoading } = useDynamicLink({ slug });

//   if (!data?.data?.links?.length) return null;

//   return (
//     <div className={`relative ${containerClassName}`}>
//       {/* Section Title */}
//       {showTitle && (
//         <h2 className="text-2xl font-semibold mb-6">
//           {data?.data?.title || "What’s New on Social"}
//         </h2>
//       )}

//       <CustomSwiper
//         swiperSlideProps={{
//           className: `!flex-shrink-0 mb-8 mt-5`,
//         }}
//         swiperOptions={{
//           spaceBetween: 53,
//           controller: { control: swiper },
//           onSwiper: (s) => setSwiper(s as DSwiper),
//           breakpoints: {
//             1280: { slidesPerView: 4 }, // desktop
//             1024: { slidesPerView: 3 }, // laptop
//             768: { slidesPerView: 2 }, // tablet
//             0: { slidesPerView: 1 }, // mobile
//           },
//         }}
//       >
//        {isLoading
//   ? Array.from({ length: 5 }).map((_, index) => (
//       <SwiperSlide key={index}>
//         <div className="flex flex-col items-center gap-4 p-4 bg-white rounded-xl shadow-md">
//           <Skeleton height={180} width={180} radius="md" />
//           <Skeleton height={16} width={120} radius="sm" />
//           <Skeleton height={16} width={80} radius="sm" />
//           <Skeleton height={42} width="100%" radius="md" />
//         </div>
//       </SwiperSlide>
//     ))
//           : data.data.links.map((item) => (
//               <SwiperSlide key={item.id}>
//                 <Link
//                   href={item.url}
//                   className="relative block w-full bg-white rounded-xl shadow-md overflow-hidden flex flex-col justify-between"
//                   style={{ height: `${cardHeight}px` }}
//                 >
//                   {/* Tag Badge */}
//                   {item?.metadata?.tag && (
//                     <div className="absolute top-2 left-2 bg-[#FFE121] w-[85px] h-[24px] rounded-[4px] flex items-center justify-center">
//                       <span className="text-[12px] font-dm-sans font-normal text-black tracking-[0.04em] leading-none">
//                         {isNaN(Number(item.metadata.tag))
//                           ? item.metadata.tag
//                           : `Save ${item.metadata.tag}%`}
//                       </span>
//                     </div>
//                   )}

//                   {/* Product Image */}
//                   <div className="flex justify-center mt-14">
//                     <div className="relative w-[140px] h-[138px]">
//                       <Image
//                         src={item.image}
//                         alt={item.text ?? "product"}
//                         fill
//                         className="object-contain"
//                       />
//                     </div>
//                   </div>

//                   {/* Title */}
//                   <h3 className="mt-5 px-4 font-dm-sans font-semibold text-[16px] text-black line-clamp-2">
//                     {item.text}
//                   </h3>

//                   {/* Rating */}
//                   {item?.metadata?.averageRating != null && (
//                     <div className="flex items-center gap-1 my-2 px-4">
//                       <Rating
//                         value={Number(item.metadata.averageRating) || 0}
//                         size="xs"
//                         fractions={2}
//                         readOnly
//                       />
//                       <span className="text-xs text-gray-500 font-medium">
//                         {Number(item.metadata.averageRating)?.toFixed(1) ||
//                           "0.0"}{" "}
//                         ({item.metadata?.reviewsCount ?? 0})
//                       </span>
//                     </div>
//                   )}

//                   {/* Quantity Buttons */}
//                   {showQuantity && item?.metadata?.lessQuanity && (
//                     <div className="flex items-center gap-2 mt-1 px-4">
//                       {item.metadata?.lessQuanity &&
//                         !item.metadata?.highQuanity && (
//                           <button className="h-[26px] px-3 bg-[#F6E4E8] text-[#962E3C] font-semibold text-sm rounded-full flex items-center justify-center min-w-[67px]">
//                             {item.metadata?.lessQuanity}
//                           </button>
//                         )}
//                       {item.metadata?.highQuanity &&
//                         !item.metadata?.lessQuanity && (
//                           <button className="h-[26px] px-3 bg-[#F6E4E8] text-[#962E3C] font-semibold text-sm rounded-full flex items-center justify-center min-w-[67px]">
//                             {item.metadata?.highQuanity}
//                           </button>
//                         )}
//                       {item.metadata?.lessQuanity &&
//                         item.metadata?.highQuanity && (
//                           <>
//                             <button className="h-[26px] px-4 bg-[#F6E4E8] text-[#962E3C] font-semibold text-sm rounded-full flex items-center justify-center min-w-[67px]">
//                               {item.metadata?.lessQuanity}
//                             </button>
//                             <button className="h-[26px] px-4 bg-white text-gray-600 font-medium text-sm rounded-full border border-gray-400 flex items-center justify-center min-w-[67px]">
//                               {item.metadata?.highQuanity}
//                             </button>
//                           </>
//                         )}
//                     </div>
//                   )}

//                   {/* Price */}
//                   <div className="flex items-center gap-3 mt-2 px-4">
//                     <span className="text-[20px] font-semibold text-[#1A0709]">
//                       ₹{item.metadata?.newPrice}
//                     </span>
//                     {item.metadata?.oldPrice && (
//                       <div className="relative">
//                         <span className="text-[14px] font-semibold text-[#9C9C9C]">
//                           ₹{item.metadata.oldPrice}
//                         </span>
//                         <div className="absolute top-1/2 left-0 w-full border-b border-[#9C9C9C]" />
//                       </div>
//                     )}
//                   </div>

//                   {/* Add to Bag Button */}
//                   <div className="px-4 pb-4 mt-2">
//                     <button className="w-full h-[42px] border border-[#962E3C] rounded-md flex items-center justify-center transition hover:bg-[#962E3C] hover:text-white">
//                       <span className="text-[16px] font-semibold text-[#962E3C] hover:text-white">
//                         Add to Bag
//                       </span>
//                     </button>
//                   </div>
//                 </Link>
//               </SwiperSlide>
//             ))}
//       </CustomSwiper>
//     </div>
//   );
// }


// "use client";

// import CustomSwiper from "@/modules/common/components/custom-swiper";
// import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";
// import SearchCard from "@/modules/search/components/search-card";
// import { default as DSwiper } from "swiper";
// import { SwiperSlide } from "swiper/react";
// import { useState } from "react";
// import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
// import SearchCardLoader from "@/modules/search/components/search-card-loader";

// interface WhatsNewOnSocialSectionProps {
//   slug: string;
//   showTitle?: boolean;
//   containerClassName?: string;
// }

// export default function WhatsNewOnSocialSection({
//   slug,
//   showTitle = true,
//   containerClassName = "",
// }: WhatsNewOnSocialSectionProps) {
//   const [swiper, setSwiper] = useState<DSwiper | null>(null);

//   const { data, isLoading } = useDynamicProductListing(slug);

//   // Correct data access
//   const products = data?.data?.data?.products;
//   const listingTitle = data?.data?.data?.listing?.title;

//   if (isLoading) {
//     return (
//       <div className="flex justify-center py-10">
//         <SearchCardLoader/>
//       </div>
//     );
//   }

//   if (!products || products.length === 0) return null;

//   return (
//     <div className={`relative ${containerClassName}`}>
//       {showTitle && (
//         <h2 className="text-2xl font-semibold mb-6">
//           {listingTitle || "What’s New on Social"}
//         </h2>
//       )}

//       <CustomSwiper
//         swiperSlideProps={{ className: "!flex-shrink-0 mb-8 mt-5" }}
//         swiperOptions={{
//           spaceBetween: 50,
//           controller: { control: swiper },
//           onSwiper: (s) => setSwiper(s as DSwiper),
//           breakpoints: {
//             1280: { slidesPerView: 4 },
//             1024: { slidesPerView: 3 },
//             768: { slidesPerView: 2 },
//             0: { slidesPerView: 1 },
//           },
//         }}
//       >
//         {products.map((item) => (
//           <SwiperSlide key={item.id}>
//             {/*Change item → product or data depending on SearchCardProps */}
//             <SearchCard product={item} />
//           </SwiperSlide>
//         ))}
//       </CustomSwiper>
//     </div>
//   );
// }

"use client";

import CustomSwiper from "@/modules/common/components/custom-swiper";
import SearchCard from "@/modules/search/components/search-card";
import { default as DSwiper } from "swiper";
import { SwiperSlide } from "swiper/react";
import { useState } from "react";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
import SearchCardLoader from "@/modules/search/components/search-card-loader";

interface WhatsNewOnSocialSectionProps {
  slug: string;
  showTitle?: boolean;
  containerClassName?: string;
}

export default function WhatsNewOnSocialSection({
  slug,
  showTitle = true,
  containerClassName = "",
}: WhatsNewOnSocialSectionProps) {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  const { data, isLoading } = useDynamicProductListing(slug);

  const products = data?.data?.data?.products;
  const listingTitle = data?.data?.data?.listing?.title;

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <SearchCardLoader />
      </div>
    );
  }

  if (!products || products.length === 0) return null;

  return (
    <div className={`container py-4 my-5 !px-0`}> {/* ✅ !px-0 removes left gap */}
      <div className="rounded-lg">

        {showTitle && (
          <div className="flex justify-between items-center px-4"> {/* ✅ px-4 only on title */}
            <h2 className="text-2xl font-semibold mb-6">
              {listingTitle || "What's New on Social"}
            </h2>
          </div>
        )}

        <div className="flex flex-col md:flex-row h-auto md:h-[410px]">
          <div className="flex-1 w-full bg-white md:h-[410px] pb-3 h-auto max-h-[500px] lg:max-h-[450px]">
            <CustomSwiper
              className="bg-white"
              swiperSlideProps={{
                className: "w-[245px] py-2 !mr-2", // ✅ removed px-1
              }}
              swiperOptions={{
                controller: { control: swiper },
                onSwiper: (s) => setSwiper(s as DSwiper),
                spaceBetween: 12,
              }}
            >
              {products.map((item) => (
                <SwiperSlide key={item.id}>
                  <SearchCard product={item} />
                </SwiperSlide>
              ))}
            </CustomSwiper>
          </div>
        </div>

      </div>
    </div>
  );
}