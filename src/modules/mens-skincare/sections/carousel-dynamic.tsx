"use client";

import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import Carousel from "./carousel";

const CarouselDynamic = () => {
  const { data } = useDynamicLink({
    slug: "web-mens-skincare-top-banner",
  });
console.log(data,"datadata")
  const sliders =
    data?.data?.links?.map((link: any) => ({
      id: link.id,
      image: link.image,
      link: link.url,
    })) || [];

  return <Carousel sliders={sliders} />;
};

export default CarouselDynamic;
