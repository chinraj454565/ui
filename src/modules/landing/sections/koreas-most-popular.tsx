"use client";

import Link from "next/link";
import { FC } from "react";
import SectionHeading from "../components/section-heading";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import OImage from "@/modules/common/components/o-image";

interface MustHaveSectionProps {}

const MustHaveSection: FC<MustHaveSectionProps> = () => {
  const { data } = useDynamicLink({
    slug: "web-koreas-most-popular",
  });
  return (
    <div className="container mt-4 md:mt-10">
      <div className="flex items-center justify-between">
        <SectionHeading title={data?.data?.title || "Korea's Most Popular"} />
      </div>

      <div className="md:grid md:grid-cols-3 gap-6 lg:gap-8 mt-3">
        {data?.data?.links?.map((item) => (
          <Link
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <OImage
              src={item.image}
              alt={item.text || ""}
              width={782}
              height={1052}
              quality={60}
              className="w-full h-full object-cover rounded-lg mb-5 md:mb-0 cursor-pointer"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MustHaveSection;
