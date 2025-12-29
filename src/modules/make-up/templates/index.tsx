"use client";

import { FC } from "react";
import TopCategorySection from "../sections/make-up-to-category";
import FanfavouriteSection from "../sections/fan-favourite-brands";
import OurBestseller from "../sections/our-bestseller";
import TrendingProducts from "../sections/trendings-products";
import ShopTheLookSection from "../components/shop-the-look";
import ShopTheLockFeaturedProductsSection from "../sections/shop-the-lock-&-featured-products";
import YourSignature from "../sections/your-signature";
import GlassSkinFinish from "../sections/glass-skin-finish";
import EverydayMakeupTools from "../sections/everyday-make-up-tools";
import CombosJustForYou from "../sections/combos-just-for-you";
import CarouselDynamic from "../sections/carousel-dynamic";
import MakeUpIntro from "../components/make-up";

const MakeUpTemplate: FC = () => {
  return (
    <div className="">
      <MakeUpIntro />
      <CarouselDynamic />
      <TopCategorySection />
      <FanfavouriteSection />
      <OurBestseller />
      <TrendingProducts />
      <ShopTheLockFeaturedProductsSection />
      <YourSignature />
      <GlassSkinFinish />
      <EverydayMakeupTools />
      <CombosJustForYou />
    </div>
  );
};

export default MakeUpTemplate;