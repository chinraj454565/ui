"use client";

import CustomSwiper from "@/modules/common/components/custom-swiper";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import SectionHeading from "@/modules/landing/components/section-heading";
import WhatsNewOnSocialSection from "@/modules/whats-new/components/product-card-design";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { default as DSwiper } from "swiper";
import { SwiperSlide } from "swiper/react";

export default function GlassSkinFinish() {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  return (
    <div className="container ">
      <WhatsNewOnSocialSection
        slug="web-make-up-glass-skin-finish"
      />
    </div>
  );
}
