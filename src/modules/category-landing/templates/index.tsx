"use client";
import Carousel from "@/modules/landing/components/carousel";
import CategoryIntro from "../sections/Intro";
import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient";
import { FC } from "react";
import TopCategorySection from "../sections/top-categories";
import TrendingOffersSection from "../sections/trending-offers";
import SkinCareIconsSection from "../sections/skin-care-icons";
import BestSellerProductsSection from "@/modules/landing/sections/best-seller-products";
import BudgetFriendlySection from "../sections/budget-section";
import ShopByConcern from "../sections/shop-by-conserts";
import BrandsToKnow from "../sections/brands-you-know";
import ConsultSection from "../sections/consult-section";
import NotSeeingResults from "../sections/quiz-section";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";

interface CategoryTemplateProps {}

const CategoryTemplate: FC<CategoryTemplateProps> = () => {
  const { data, isLoading } = useDynamicLink({ slug: "categories-banners" });
  return (
    <div className="container">
      <CategoryIntro />
      {Array.isArray(data?.data?.links) && data.data.links.length > 0 && (
        <Carousel
          sliders={data.data.links}
          sliderClassName="w-full aspect-[1240/467]"
        />
      )}
      <TrendingOffersSection />
      <TopCategorySection />
      <SkinCareIconsSection />
      <NotSeeingResults />
      <BestSellerProductsSection disabled="disable" />
      <BudgetFriendlySection />
      <ShopByConcern />
      <BrandsToKnow />
      <ConsultSection />
    </div>
  );
};

export default CategoryTemplate;
