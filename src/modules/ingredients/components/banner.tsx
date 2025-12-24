"use client";

import CustomSwiper from "@/modules/common/components/custom-swiper";
import OImage from "@/modules/common/components/o-image";
import { IBanner } from "@/modules/types/banner";
import Link from "next/link";
import { FC, useState } from "react";
import { default as DSwiper } from "swiper";

interface IngredientBannerProps {
  banners: IBanner[];
}

const IngredientBanner: FC<IngredientBannerProps> = ({ banners }) => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  if (!banners || banners.length === 0) {
    return null;
  }

  // If only one banner, render without swiper
  if (banners.length === 1) {
    const banner = banners[0];
    const content = (
      <OImage
        src={banner.image}
        alt={"Ingredient Banner"}
        width={1200}
        height={400}
        className="w-full h-auto object-cover rounded-lg aspect-[1240/296]"
      />
    );
    return (
      <div className="container my-4">
        {banner.link ? <Link href={banner.link}>{content}</Link> : content}
      </div>
    );
  }

  // Multiple banners - use swiper carousel
  return (
    <div className="container my-4">
      <CustomSwiper
        swiperSlideProps={{ className: "w-full" }}
        swiperOptions={{
          slidesPerView: 1,
          spaceBetween: 0,
          loop: banners.length > 1,
          autoplay: {
            delay: 5000,
            disableOnInteraction: false,
          },
          controller: {
            control: swiper,
          },
          onSwiper: (s) => {
            setSwiper(s as DSwiper);
          },
        }}
      >
        {banners.map((banner) => {
          const content = (
            <OImage
              src={banner.image}
              alt={"Ingredient Banner"}
              width={1200}
              height={400}
              className="w-full h-auto object-cover rounded-lg aspect-[1240/296"
            />
          );
          return banner.link ? (
            <Link key={banner.id} href={banner.link}>
              {content}
            </Link>
          ) : (
            <div key={banner.id}>{content}</div>
          );
        })}
      </CustomSwiper>
    </div>
  );
};

export default IngredientBanner;
