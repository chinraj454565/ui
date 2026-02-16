// "use client";

// import SectionHeading from "@/modules/landing/components/section-heading";
// import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
// import { FC } from "react";
// import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";

// interface FeaturedBrandsSectionProps {}

// const FeaturedBrandsSection: FC<FeaturedBrandsSectionProps> = () => {
//   const { data, isLoading } = useDynamicLink({
//     slug: "web-mens-skincare-below-gym-or-travel-essential",
//   });
// console.log("dataaa",data)
//   const filteredItems =
//     data?.data?.links?.filter(
//       (item: any) => item.order >= 0 && item.order <= 4
//     ) || [];

//   const skeletonItems = Array.from({ length: 5 });

//   return (
//     <div className="container mb-4">
//       <div className="flex items-center justify-between">
//          <SectionHeading
//                 title={data?.data?.title || "Featured Brands"}
//               />
//       </div>

//       {/* Cards with equal gap, last one no extra space */}
//       <div className="flex gap-8 mt-6 overflow-x-auto pb-4">
//         {isLoading
//           ? skeletonItems.map((_, index) => (
//               <div
//                 key={index}
//                 className="min-w-[224px] h-[289px] bg-white shadow-faint rounded-[10px] overflow-hidden last:mr-0"
//               >
//                 <Skeleton height={217} width="100%" />

//                 <div className="p-4 text-left">
//                   <Skeleton height={18} width="70%" className="mb-2" />
//                   <Skeleton height={14} width="60%" />
//                 </div>
//               </div>
//             ))
//           : filteredItems.map((item: any, index: number) => (
//               <div
//                 key={index}
//                 className="min-w-[224px] h-[289px] bg-white shadow-faint rounded-[10px] overflow-hidden cursor-pointer last:mr-0"
//               >
//                 <div className="w-[224px] h-[217px] rounded-t-[10px] overflow-hidden">
//                   <img
//                     src={item.image}
//                     alt={item.text}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>

//                 <div className="w-[224px] h-[72px] px-3 py-2 bg-[#FCE1D3] rounded-b-[10px]">
//                   <p className="text-[14px] font-medium leading-[18px] mb-1">
//                     {item.text}
//                   </p>

//                   <p className="text-[12px] font-light leading-[14px] text-[#555] line-clamp-2">
//                     {item.metadata?.description ?? ""}
//                   </p>
//                 </div>
//               </div>
//             ))}
//       </div>
//     </div>
//   );
// };

// export default FeaturedBrandsSection;


"use client";

import SectionHeading from "@/modules/landing/components/section-heading";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import { FC } from "react";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";

interface FeaturedBrandsSectionProps {}

const FeaturedBrandsSection: FC<FeaturedBrandsSectionProps> = () => {
  const { data, isLoading } = useDynamicLink({
    slug: "web-mens-skincare-below-gym-or-travel-essential",
  });

  // Filter only first 5 ordered items
  const filteredItems =
    data?.data?.links?.filter(
      (item: any) => item.order >= 0 && item.order <= 4
    ) || [];

  const skeletonItems = Array.from({ length: 5 });

  return (
    <div className="container mb-4">
      {/* Heading */}
      <div className="flex items-center justify-between">
        <SectionHeading title={data?.data?.title || "Featured Brands"} />
      </div>

      {/* Cards */}
      <div className="flex gap-8 mt-6 overflow-x-auto pb-4 scroll-smooth">
        {isLoading
          ? skeletonItems.map((_, index) => (
              <div
                key={index}
                className="min-w-[224px] h-[289px] bg-white shadow-faint rounded-[10px] overflow-hidden"
              >
                <Skeleton height={217} width="100%" />

                <div className="p-4 text-left">
                  <Skeleton height={18} width="70%" className="mb-2" />
                  <Skeleton height={14} width="60%" />
                </div>
              </div>
            ))
          : filteredItems.map((item: any, index: number) => (
              <a
                key={index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[224px] h-[289px] bg-white shadow-faint rounded-[10px] overflow-hidden block "
              >
                {/* Image */}
                <div className="w-[224px] h-[217px] rounded-t-[10px] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.text || "brand"}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Text Area */}
                <div className="w-[224px] h-[72px] px-3 py-2 bg-[#FCE1D3] rounded-b-[10px]">
                  <p className="text-[14px] font-medium leading-[18px] mb-1 line-clamp-1">
                    {item.text}
                  </p>

                  <p className="text-[12px] font-light leading-[14px] text-[#555] line-clamp-2">
                    {item.metadata?.description ?? ""}
                  </p>
                </div>
              </a>
            ))}
      </div>
    </div>
  );
};

export default FeaturedBrandsSection;
