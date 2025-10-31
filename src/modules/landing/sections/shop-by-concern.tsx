"use client";
import { FC } from "react";
import ConcernCard from "../components/concern-card";
import SectionHeading from "../components/section-heading";
import { concerns } from "../data/concerns";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";

interface ShopByConcernSectionProps {}

const ShopByConcernSection: FC<ShopByConcernSectionProps> = () => {
  const { data } = useDynamicLink({
    slug: "web-landing-shop-by-concern",
  });
  return (
    <div className="container mt-10 mb-4">
      <div className="flex items-center justify-between mb-4">
        <SectionHeading title={data?.data?.title || "Shop by Concern"} />
        {/* <Link
          href='/concerns'
          className='flex items-center gap-2 font-medium text-gray-600 hover:text-gray-800 transition-colors'
        >
          View all <LuChevronRight />
        </Link> */}
      </div>

      {/* Grid layout for concerns */}
      <div className="grid  grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {data?.data?.links?.slice(0, 4)?.map((concern) => (
          <ConcernCard
            key={concern?.id}
            oreintation="vertical"
            title={concern?.text || ""}
            description={concern?.metadata?.description || ""}
            image={concern?.image || ""}
            link={concern?.url || "#"}
            backgroundColor={concern?.metadata?.backgroundColor || "#fff"}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:hidden">
        <div className="space-y-4">
          {/* Fifth concern - full width horizontal */}
          {data?.data?.links?.[4] && (
            <div className="w-full">
              <ConcernCard
                key={data?.data?.links?.[4]?.id}
                oreintation="horizontal"
                title={data?.data?.links?.[4]?.text || ""}
                description={
                  data?.data?.links?.[4]?.metadata?.description || ""
                }
                image={data?.data?.links?.[4]?.image || ""}
                link={data?.data?.links?.[4]?.url || "#"}
                backgroundColor={
                  data?.data?.links?.[4]?.metadata?.backgroundColor || "#fff"
                }
              />
            </div>
          )}

          {/* Sixth & Seventh - side by side vertical cards */}
          <div className="grid  grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {data?.data?.links?.slice(5)?.map((concern) => (
              <ConcernCard
                key={concern?.id}
                oreintation="vertical"
                title={concern?.text || ""}
                description={concern?.metadata?.description || ""}
                image={concern?.image || ""}
                link={concern?.url || "#"}
                backgroundColor={concern?.metadata?.backgroundColor || "#fff"}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop layout (grid) for last 3 concerns */}
      <div className="hidden lg:grid grid-cols-3 gap-4">
        {data?.data?.links?.slice(4)?.map((concern) => (
          <ConcernCard
            key={concern?.id}
            oreintation="horizontal"
            title={concern?.text || ""}
            description={concern?.metadata?.description || ""}
            image={concern?.image || ""}
            link={concern?.url || "#"}
            backgroundColor={concern?.metadata?.backgroundColor || "#fff"}
          />
        ))}
      </div>
    </div>
  );
};

export default ShopByConcernSection;
