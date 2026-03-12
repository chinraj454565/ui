// "use client";
// import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
// import Image from "next/image";
// import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton"; // ← your loader

// export default function FanfavouriteSection() {
//   const { data, isLoading } = useDynamicLink({
//     slug: "web-make-up-below-top-category",
//   });
// console.log("dataaa",data)
//   // Show only cards where order = 0,1,2
//   const cards = (data?.data?.links || []).filter(
//     (card: any) => card.order === 0 || card.order === 1 || card.order === 2
//   );

//   return (
//     <div className="max-w-[1240px] mx-auto mt-6 mb-5">
//       <div className="bg-[#F6E4E8] rounded-[10px] p-6">
//         {/* Heading */}
//         <h2 className="text-[26px] font-semibold text-black mb-5">
//           {data?.data?.title || "Fan Favourite Brands"}
//         </h2>

//         {/* Cards Section */}
//         <div className="grid grid-cols-3 gap-10">
//           {!isLoading &&
//             cards.map((card: any) => (
//               <div key={card.id} className="w-[340px]">
//                 {/* Image */}
//                 <div className="w-full h-[320px] rounded-t-[10px] relative overflow-hidden bg-gray-100">
//                   <Image
//                     src={card.image}
//                     alt={card.text}
//                     fill
//                     className="object-cover"
//                   />

//                   {/* Logo */}
//                   {card.metadata?.logo && (
//                     <img
//                       src={card.metadata.logo}
//                       className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[120px]"
//                     />
//                   )}
//                 </div>

//                 {/* Text */}
//                 <div className="w-full h-[96px] border border-[#C5C5C5] rounded-b-[10px] p-2 bg-[#F6E4E8]">
//                   <h3 className="text-[20px] font-semibold text-black">
//                     {card.text}
//                   </h3>

//                   <p className="text-[14px] font-light text-black mt-1 leading-[21px]">
//                     {card.metadata?.description}
//                   </p>
//                 </div>
//               </div>
//             ))}

//           {/* Loading State */}
//           {isLoading &&
//             [1, 2, 3].map((i) => (
//               <div key={i} className="w-[340px]">
//                 <Skeleton height={320} radius="md" className="mb-2" /> 
//                 <Skeleton height={96} radius="md" />                  
//               </div>
//             ))}
//         </div>
//       </div>
//     </div>
//   );
// }


// "use client";
// import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
// import Image from "next/image";
// import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";

// export default function FanfavouriteSection() {
//   const { data, isLoading } = useDynamicLink({
//     slug: "web-make-up-below-top-category",
//   });

//   // Show only order 0,1,2
//   const cards = (data?.data?.links || []).filter(
//     (card: any) => card.order === 0 || card.order === 1 || card.order === 2
//   );

//   const openLink = (url?: string) => {
//     if (!url) return;
//     window.open(url, "_blank"); // open in new tab
//   };

//   return (
//     <div className="max-w-[1240px] mx-auto mt-6 mb-5">
//       <div className="bg-[#F6E4E8] rounded-[10px] p-6">
//         {/* Heading */}
//         <h2 className="text-[26px] font-semibold text-black mb-5">
//           {data?.data?.title || "Fan Favourite Brands"}
//         </h2>

//         {/* Cards */}
//         <div className="grid grid-cols-3 gap-10">
//           {!isLoading &&
//             cards.map((card: any) => (
//               <div
//                 key={card.id}
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => openLink(card.url)}
//                 onKeyDown={(e) => e.key === "Enter" && openLink(card.url)}
//                 className="w-[340px] cursor-pointer group"
//               >
//                 {/* Image */}
//                 <div className="w-full h-[320px] rounded-t-[10px] relative overflow-hidden bg-gray-100">
//                   <Image
//                     src={card.image}
//                     alt={card.text}
//                     fill
//                     className="object-cover"
//                   />

//                   {/* Logo */}
//                   {card.metadata?.logo && (
//                     <img
//                       src={card.metadata.logo}
//                       className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[120px]"
//                     />
//                   )}
//                 </div>

//                 {/* Text */}
//                 <div className="w-full h-[96px] border border-[#C5C5C5] rounded-b-[10px] p-2 bg-[#F6E4E8] group-hover:bg-[#f3d8df] transition">
//                   <h3 className="text-[20px] font-semibold text-black">
//                     {card.text}
//                   </h3>

//                   <p className="text-[14px] font-light text-black mt-1 leading-[21px]">
//                     {card.metadata?.description}
//                   </p>
//                 </div>
//               </div>
//             ))}

//           {/* Skeleton */}
//           {isLoading &&
//             [1, 2, 3].map((i) => (
//               <div key={i} className="w-[340px]">
//                 <Skeleton height={320} radius="md" className="mb-2" />
//                 <Skeleton height={96} radius="md" />
//               </div>
//             ))}
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import Image from "next/image";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";

export default function FanfavouriteSection() {
  const { data, isLoading } = useDynamicLink({
    slug: "web-make-up-below-top-category",
  });

  // Show only order 0,1,2
  const cards = (data?.data?.links || []).filter(
    (card: any) => card.order === 0 || card.order === 1 || card.order === 2
  );

  const openLink = (url?: string) => {
    if (!url) return;
    window.open(url, "_blank");
  };

  return (
    <div className="max-w-[1240px] mx-auto mt-6 mb-5 px-4 sm:px-6 lg:px-0">
      <div className="bg-[#F6E4E8] rounded-[10px] p-4 sm:p-6">
        {/* Heading */}
        <h2 className="text-[22px] sm:text-[26px] font-semibold text-black mb-4 sm:mb-5">
          {data?.data?.title || "Fan Favourite Brands"}
        </h2>

        {/*
          Single DOM — CSS handles both layouts:
          Mobile:  flex + overflow-x-auto (horizontal scroll, cards peek)
          Desktop: flex wraps into grid-like row via lg: overrides
        */}
        <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide lg:overflow-x-visible lg:grid lg:grid-cols-3 lg:gap-10 lg:mx-0 lg:px-0 lg:pb-0 lg:snap-none">
          {!isLoading &&
            cards.map((card: any) => (
              <div
                key={card.id}
                role="button"
                tabIndex={0}
                onClick={() => openLink(card.url)}
                onKeyDown={(e) => e.key === "Enter" && openLink(card.url)}
                className="flex-shrink-0 w-[72vw] max-w-[300px] cursor-pointer group snap-start lg:flex-shrink lg:w-full lg:max-w-none"
              >
                {/* Image */}
                <div className="w-full h-[260px] lg:h-[320px] rounded-t-[10px] relative overflow-hidden bg-gray-100">
                  <Image
                    src={card.image}
                    alt={card.text}
                    fill
                    className="object-cover"
                  />
                  {card.metadata?.logo && (
                    <img
                      src={card.metadata.logo}
                      alt=""
                      className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[100px] lg:w-[120px]"
                    />
                  )}
                </div>
                {/* Text */}
                <div className="w-full border border-[#C5C5C5] rounded-b-[10px] p-2 bg-[#F6E4E8] group-hover:bg-[#f3d8df] transition min-h-[80px] lg:h-[96px] lg:min-h-0">
                  <h3 className="text-[16px] lg:text-[20px] font-semibold text-black leading-tight">
                    {card.text}
                  </h3>
                  <p className="text-[13px] lg:text-[14px] font-light text-black mt-1 leading-[20px] lg:leading-[21px]">
                    {card.metadata?.description}
                  </p>
                </div>
              </div>
            ))}

          {/* Skeleton */}
          {isLoading &&
            [1, 2, 3].map((i) => (
              <div key={i} className="flex-shrink-0 w-[72vw] max-w-[300px] lg:flex-shrink lg:w-full lg:max-w-none">
                <Skeleton height={260} radius="md" className="mb-2" />
                <Skeleton height={80} radius="md" />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}