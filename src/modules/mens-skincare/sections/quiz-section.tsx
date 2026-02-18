// "use client";

// import React from "react";
// import Image from "next/image";
// import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
// import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";

// const NotSeeingResults: React.FC = () => {
//   const { data, isLoading } = useDynamicLink({
//     slug: "web-mens-skincare-below-shop-by-concern",
//   });
// console.log("dataa",data)
//   const firstLink = data?.data?.links?.[0];
//   const imageUrl = firstLink?.image ?? "";

//   return (
//     <div className="container mt-4">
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
// import Image from "next/image";
// import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
// import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";

// const NotSeeingResults: React.FC = () => {
//   const { data, isLoading } = useDynamicLink({
//     slug: "web-mens-skincare-below-shop-by-concern",
//   });

//   const firstLink = data?.data?.links?.[0];
//   const imageUrl = firstLink?.image ?? "";
//   const redirectUrl = firstLink?.url ?? "#";

//   if (!imageUrl) return null; // safety

//   return (
//     <div className="container mt-4">
//       {isLoading ? (
//         <Skeleton height={279} width="100%" radius="lg" />
//       ) : (
//         <a
//           href={redirectUrl}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="block"
//         >
//           <Image
//             alt="Consultation Doctor"
//             src={imageUrl}
//             width={1247}
//             height={279}
//             className="aspect-[1/1] md:aspect-[1247/279] rounded-lg object-cover cursor-pointer"
//           />
//         </a>
//       )}
//     </div>
//   );
// };

// export default NotSeeingResults;
"use client";

import React from "react";
import Image from "next/image";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";

const NotSeeingResults: React.FC = () => {
  const { data, isLoading } = useDynamicLink({
    slug: "web-mens-skincare-below-shop-by-concern",
  });

  const firstLink = data?.data?.links?.[0];
  const imageUrl = firstLink?.image ?? "";
  const redirectUrl = firstLink?.url ?? "#";

  if (!imageUrl) return null;

  return (
    <div className="w-full px-4 sm:px-6 lg:px-0 lg:container mt-4">
      {isLoading ? (
        <Skeleton height={279} width="100%" radius="lg" />
      ) : (
        <a
          href={redirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full"
        >
          <Image
            alt="Consultation Doctor"
            src={imageUrl}
            width={1247}
            height={279}
            className="w-full h-auto rounded-lg cursor-pointer"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1247px"
          />
        </a>
      )}
    </div>
  );
};

export default NotSeeingResults;