// "use client";

// import React from "react";
// import Image from "next/image";
// import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
// import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";

// const NotSeeingResults: React.FC = () => {
//   const { data, isLoading } = useDynamicLink({
//     slug: "web-whats-new-below-social",
//   });

//   const firstLink = data?.data?.links?.[0];
//   const imageUrl = firstLink?.image ?? "";

//   return (
//     <div className="container">
//       {isLoading ? (
//         // Show skeleton while loading
//         <Skeleton height={279} width="100%" radius="lg" />
//       ) : (
//         <Image
//           alt="Consultation Doctor"
//           src={imageUrl}
//           width={1247}
//           height={279}
//           className="aspect-[1/1] md:aspect-[1247/279] rounded-lg object-cover"
//         />
//       )}
//     </div>
//   );
// };

// export default NotSeeingResults;


// "use client";

// import React from "react";
// import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
// import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";
// import Carousel, { BrandBanner } from "@/modules/sale/sections/carousel";

// const NotSeeingResults: React.FC = () => {
//   const { data, isLoading } = useDynamicLink({
//     slug: "web-whats-new-below-social",
//   });

//   // Convert API → carousel format
//   const sliders: BrandBanner[] =
//     data?.data?.links?.map((item: any) => ({
//       id: String(item.id),
//       image: item.image,
//       link: item.url,
//     })) || [];

//   return (
//     <div className="container">
//       {isLoading ? (
//         <Skeleton height={279} width="100%" radius="lg" />
//       ) : (
//         <Carousel sliders={sliders} />
//       )}
//     </div>
//   );
// };

// export default NotSeeingResults;


"use client";

import React from "react";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";
import Carousel, { BrandBanner } from "@/modules/sale/sections/carousel";

const NotSeeingResults: React.FC = () => {
  const { data, isLoading } = useDynamicLink({
    slug: "web-whats-new-below-social",
  });

  // Convert API → carousel format
  const sliders: BrandBanner[] =
    data?.data?.links?.map((item: any) => ({
      id: String(item.id),
      image: item.image,
      link: item.url,
    })) || [];

  return (
    <div className="container mt-16 md:mt-20">
      {isLoading ? (
        <Skeleton height={279} width="100%" radius="lg" />
      ) : (
        <Carousel sliders={sliders} />
      )}
    </div>
  );
};

export default NotSeeingResults;