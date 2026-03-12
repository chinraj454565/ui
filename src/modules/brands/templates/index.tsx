"use client";
import OImage from "@/modules/common/components/o-image";
import Link from "next/link";
import type { FC } from "react";
import BrandIntro from "../components/brand-intro";
import FeaturedBrandsSection from "../components/feature-brands";
import Brands from "../components/brands";
import Carousel from "../sections/carousel";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import CarouselDynamic from "../sections/carousel-dynamic";
import FeaturedBrands from "../sections/featured-brands";
import BrandsIntro from "../sections/brands";

interface BrandsTemplateProps {}

const BrandsTemplate: FC<BrandsTemplateProps> = async () => {
  return (
    <div className="container">
      {/* <BrandIntro /> */}
      <BrandsIntro />
      <CarouselDynamic />
      <FeaturedBrands />
      {/* <FeaturedBrandsSection /> */}
      <Brands />
    </div>
  );
};

export default BrandsTemplate;

