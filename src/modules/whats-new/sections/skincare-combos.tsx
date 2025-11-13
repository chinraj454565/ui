"use client";

import CustomSwiper from "@/modules/common/components/custom-swiper";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import SectionHeading from "@/modules/landing/components/section-heading";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { default as DSwiper } from "swiper";
import { SwiperSlide } from "swiper/react";
import WhatsNewOnSocialSection from "../components/product-card-design";

export default function SkincareCombos() {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  const { data } = useDynamicLink({
    slug: "web-whats-new-below-beauty-favorites",
  });

  return (
    <div className="container ">
      <WhatsNewOnSocialSection
        slug="web-whats-new-skincare-combos"
      />
    </div>
  );
}
