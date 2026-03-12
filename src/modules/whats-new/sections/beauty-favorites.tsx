"use client";

import CustomSwiper from "@/modules/common/components/custom-swiper";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import SectionHeading from "@/modules/landing/components/section-heading";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { default as DSwiper } from "swiper";
import { SwiperSlide } from "swiper/react";

export default function BeautyFavorites() {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const { data, isLoading } = useDynamicLink({
    slug: "web-whats-new-below-top-categories",
  });

  return (
    <div className="container">
      {/* Title */}
      <SectionHeading
        title={data?.data?.title || "Discover New Beauty Favorites"}
      />

      <CustomSwiper
        swiperSlideProps={{ className: "w-[390px] mb-8 mt-5" }}
        swiperOptions={{
          spaceBetween: 35,
          controller: { control: swiper },
          onSwiper: (swiper) => setSwiper(swiper as DSwiper),
        }}
      >
        {isLoading
          ? // Skeleton placeholders while loading
            Array.from({ length: 4 }).map((_, index) => (
              // <SwiperSlide key={index}>
              //   <div className="block w-[390px]">
              //     {/* Image Skeleton */}
              //     <Skeleton height={318} width="100%" radius="md" />
              //     {/* Title & Description Skeleton */}
              //     <div className="h-[104px] w-full rounded-b-[10px] bg-[#FCE1D3] px-4 py-3 flex flex-col justify-center">
              //       <Skeleton height={22} width={180} radius="sm" />
              //       <div className="mt-2 flex flex-col gap-1">
              //         <Skeleton height={14} width="90%" radius="sm" />
              //         <Skeleton height={14} width="70%" radius="sm" />
              //       </div>
              //     </div>
              //   </div>
              // </SwiperSlide>
              <SwiperSlide key={index}>
                <div className="block w-[390px]">
                  <Skeleton height={422} width="100%" radius="md" />
                </div>
              </SwiperSlide>
            ))
          : // Actual content when loaded
            data?.data?.links.map((item) => (
              <SwiperSlide key={item.id}>
                {/* <Link href={item.url} className="block w-[390px]">
                  IMAGE
                  <div className="relative w-[390px] h-[318px] rounded-t-[10px] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item?.text ?? "image"}
                      fill
                      className="object-cover"
                    />
                  </div>

                  TITLE + DESCRIPTION
                  <div className="h-[104px] w-full rounded-b-[10px] bg-[#FCE1D3] px-4 py-3 flex flex-col justify-center overflow-hidden">
                    <h3 className="font-dm-sans font-medium text-[22px] leading-[100%] text-black">
                      {item?.text}
                    </h3>
                    {item?.metadata?.description && (
                      <p className="font-dm-sans text-[14px] leading-tight text-gray-600 mt-2 line-clamp-2">
                        {item?.metadata?.description}
                      </p>
                    )}
                  </div>
                </Link> */}
                <Link href={item.url} className="block w-[390px]">
                  <div className="relative w-[390px] h-[422px] rounded-[10px] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item?.text ?? "image"}
                      fill
                      className="object-cover"
                    />
                  </div>
                </Link>
              </SwiperSlide>
            ))}
      </CustomSwiper>
    </div>
  );
}
