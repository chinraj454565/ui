"use client";

import Link from "next/link";
// import { concerns } from "../data/concerns";
import Image from "next/image";
import SectionHeading from "@/modules/landing/components/section-heading";
import { SwiperSlide } from "swiper/react";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";

const ShopByConcern = () => {
  const { data } = useDynamicLink({
    slug: "web-mens-skincare-below-budget-friendly-buys",
  });
  return (
    <section className="container mx-auto py-8">
      <SectionHeading title={data?.data?.title || "Shop by Concern"} />

      <CustomSwiper
        swiperSlideProps={{ className: "w-[150px] sm:w-[180px] mt-1 sm:mt-3" }}
        swiperOptions={{
          spaceBetween: 16,
          breakpoints: {
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          },
        }}
      >
        {data?.data?.links.map((item) => (
          <SwiperSlide key={item.id}>
            <Link
              href={item.url}
              className="relative w-full pt-[100%] rounded-lg overflow-hidden group block"
            >
              <Image
                src={item.image}
                alt={item?.text || "Shop by Concern"}
                fill
                className="object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />
              <div className="absolute inset-0 flex items-center justify-center p-2 text-center">
                <p className="text-white font-medium text-sm leading-tight whitespace-pre-wrap break-words">
                  {item?.text}
                </p>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </CustomSwiper>
    </section>
  );
};

export default ShopByConcern;
