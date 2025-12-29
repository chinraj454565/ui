"use client";

import { FC } from "react";
import TopCategorySection from "../sections/mens-skincare-top-category";
import Popular from "../sections/popular";
import BudgetFriendlySection from "../sections/budget-section";
import ShopByConcern from "../sections/shop-by-conserts";
import NotSeeingResults from "../sections/quiz-section";
import GymOrTravelEssentialSection from "../sections/gym-or-travel-essential";
import NotSeeingResults2 from "../sections/quiz-section2";
import FeaturedBrandsSection from "../sections/featured-brands";
import CarouselDynamic from "../sections/carousel-dynamic";
import MensSkinCareIntro from "../components/mens-skincare-intro";


const MensSkincareTemplate: FC = () => {
  return (
    <div className="">
      <MensSkinCareIntro />
      <CarouselDynamic />
      <TopCategorySection />
      <Popular />
      <BudgetFriendlySection />
      <ShopByConcern />
      <NotSeeingResults />
      <GymOrTravelEssentialSection />
      <FeaturedBrandsSection />
      <NotSeeingResults2 />
    </div>
  );
};

export default MensSkincareTemplate;