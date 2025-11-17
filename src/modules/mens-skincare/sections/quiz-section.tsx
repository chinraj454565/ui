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

  return (
    <div className="container mt-4">
      {isLoading ? (
        // Show skeleton while loading
        <Skeleton height={279} width="100%" radius="lg" />
      ) : (
        <Image
          alt="Consultation Doctor"
          src={imageUrl}
          width={1247}
          height={279}
          className="aspect-[1/1] md:aspect-[1247/279] rounded-lg object-cover"
        />
      )}
    </div>
  );
};

export default NotSeeingResults;
