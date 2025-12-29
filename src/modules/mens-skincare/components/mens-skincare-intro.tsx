"use client";

import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import type { FC } from "react";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";

const MensSkinCareIntro: FC = () => {
  const { data, isLoading } = useDynamicLink({
    slug: "web-mens-skincare-top-banner",
  });

  // ✅ Correct metadata location
  const meta = data?.data?.metadata;

  const title = meta?.pageTitle || "Skincare Loved by Thousands";
  const description =
    meta?.description || "Tried. Tested. Totally Worth It.";

  return (
    <section className="py-6 bg-white">
      <div className="container px-4">
        {isLoading ? (
          <div>
            <Skeleton height={24} width={160} radius="sm" className="mb-2" />
            <Skeleton height={16} width="70%" radius="sm" />
          </div>
        ) : (
          <>
            <h2 className="text-xl md:text-2xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm md:text-base text-gray-700">
              {description}
            </p>
          </>
        )}
      </div>
    </section>
  );
};

export default MensSkinCareIntro;
