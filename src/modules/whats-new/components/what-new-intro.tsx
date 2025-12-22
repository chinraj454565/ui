"use client";

import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import type { FC } from "react";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";

const WhatsNewIntro: FC = () => {
  const { data, isLoading } = useDynamicLink({
    slug: "web-what-new-top-banner",
  });

  // Extract metadata safely
  const meta = data?.data?.links?.[0]?.metadata || {};
  const title = meta.title || "What’s New";
  const description =
    meta.description ||
    "Fresh drops, trending picks & latest beauty finds — explore what’s just landed!";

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

export default WhatsNewIntro;
