// "use client";

// import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";
// import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
// import GlowGoalCard from "../components/glow-goal-card";

// export default function WhatsYourGlowGoal() {
//   const { data, isLoading } = useDynamicLink({
//     slug: "web-bundles-below-ingredients-focused-bundles",
//   });

//   const items = data?.data?.links || [];

//   // 🔥 Skeleton UI while loading
//   if (isLoading) {
//     return (
//       <div className="max-w-[1240px] mx-auto mt-10">
//         <Skeleton height={30} width={260} radius="md" className="mb-8" />

//         <div className="grid grid-cols-3 gap-x-8 gap-y-12">
//           {Array.from({ length: 3 }).map((_, i) => (
//             <div key={i} className="relative w-[370px] h-[355px]">
//               <Skeleton height={300} radius={10} />
//               <Skeleton height={20} width="70%" radius="sm" className="mt-3" />
//               <Skeleton height={42} width={141} radius="sm" className="mt-3" />
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   }

//   if (!items.length) return null;

//   return (
//     <div className="max-w-[1240px] mx-auto mt-10">
//       <h2 className="font-dmSans font-semibold text-[26px] leading-[1] tracking-normal mb-10 text-left">
//         {data?.data?.title}
//       </h2>

//       {/* Grid layout */}
//       <div className="grid grid-cols-3 gap-x-8 gap-y-12">
//         {items.map((item) => (
//           <GlowGoalCard
//             key={item.id}
//             image={item.image ?? ""}
//             title={item.text ?? ""}
//             url={item.url ?? ""}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }


"use client";

import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import GlowGoalCard from "../components/glow-goal-card";

export default function WhatsYourGlowGoal() {
  const { data, isLoading } = useDynamicLink({
    slug: "web-bundles-below-ingredients-focused-bundles",
  });

  const items = data?.data?.links || [];

  // 🔥 Skeleton UI while loading
  if (isLoading) {
    return (
      <div className="w-full max-w-[1240px] mx-auto mt-10 px-4 sm:px-6 lg:px-8">
        <Skeleton height={30} width={260} radius="md" className="mb-8" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="relative w-full">
              <Skeleton height={300} radius={10} />
              <Skeleton height={20} width="70%" radius="sm" className="mt-3" />
              <Skeleton height={42} width={141} radius="sm" className="mt-3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!items.length) return null;

  return (
    <div className="w-full max-w-[1240px] mx-auto mt-10 px-4 sm:px-6 lg:px-8">
      <h2 className="font-dmSans font-semibold text-[22px] sm:text-[26px] leading-[1] tracking-normal mb-6 sm:mb-10 text-left">
        {data?.data?.title}
      </h2>

      {/* Responsive Grid: 1 col mobile → 2 col tablet → 3 col desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        {items.map((item) => (
          <GlowGoalCard
            key={item.id}
            image={item.image ?? ""}
            title={item.text ?? ""}
            url={item.url ?? ""}
          />
        ))}
      </div>
    </div>
  );
}