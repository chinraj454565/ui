"use client";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import Link from "next/link";
import { FC, useState } from "react";
import { LuChevronRight } from "react-icons/lu";
import { default as DSwiper } from "swiper";
import BrandCard from "../components/brand-card";
import SectionHeading from "../components/section-heading";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";

interface BrandsSectionProps {}

const BrandsSection: FC<BrandsSectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const { data } = useDynamicLink({
    slug: "web-shop-by-brands",
  });

  return (
    <div className="bg-[#F6E4E8] py-5 mt-10">
      <div className="container">
        <div className="flex items-center justify-between">
          <SectionHeading title={data?.data?.title || "Shop by Brands"} />
          <Link href="/brands" className="flex items-center gap-2 font-medium">
            View all <LuChevronRight />
          </Link>
        </div>

        <CustomSwiper
          swiperSlideProps={{ className: "w-[238px] my-6" }}
          swiperOptions={{
            controller: {
              control: swiper,
            },
            spaceBetween: 20,
            onSwiper: (swiper) => {
              setSwiper(swiper as DSwiper);
            },
          }}
        >
          {data?.data?.links?.map((brand) => (
            <BrandCard
              key={brand.id}
              name={brand.text || ""}
              image={brand.image}
              url={brand.url}
            />
          ))}
        </CustomSwiper>
      </div>
    </div>
  );
};

export default BrandsSection;
