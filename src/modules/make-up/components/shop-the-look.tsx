"use client";

import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import Image from "next/image";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";
import CustomSwiper from "@/modules/common/components/custom-swiper";

export default function ShopTheLookSection() {
  const { data, isLoading } = useDynamicLink({
    slug: "web-make-up-below-trendings-products",
  });
console.log("dataaaa",data)
  const cards = data?.data?.links || [];
const openLink = (url?: string) => {
  if (!url) return;
  window.open(url, "_blank"); // open in new tab
};

  return (
    <div className="container py-6 ">

      {/* Heading */}
      <h2 className="text-[26px] font-semibold text-black mb-5">
        {data?.data?.title || "Shop the Look"}
      </h2>

      {/* Loader */}
      {isLoading && (
        <div className="flex gap-4">
          <Skeleton height={260} width={245} radius={10} />
          <Skeleton height={260} width={245} radius={10} />
          <Skeleton height={260} width={245} radius={10} />
        </div>
      )}

      {!isLoading && (
        
        <CustomSwiper
          swiperOptions={{
            slidesPerView: 4.5,
            spaceBetween: 20,
            breakpoints: {
              320: { slidesPerView: 1.2 },
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 4.5 },
            },
          }}
        >
          {cards.map((item: any, index: number) => (
            // <div key={index}>
            <div
  key={index}
  role="button"
  tabIndex={0}
  onClick={() => openLink(item.url)}
  onKeyDown={(e) => e.key === "Enter" && openLink(item.url)}
  className="cursor-pointer group"
>
              <div className="w-[245px] h-[260px] rounded-[10px] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title || "Shop Item"}
                  width={245}
                  height={260}
                  className="w-full h-full object-cover rounded-[10px]"
                />
              </div>

              <p className="text-[18px] font-semibold text-black leading-none mt-3">
                {item.text}
              </p>
            </div>
          ))}
        </CustomSwiper>
      )}

    </div>
  );
}
