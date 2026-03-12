"use client";

import { FC } from "react";
import MostLovedThisWeek from "../sections/most-loved-this-week";
import BeautyBarnBestsellers from "../sections/beauty-barn-bestsellers";
import TopRatedInKorea from "../sections/top-rated-in-korea";
import CarouselDynamic from "../sections/carousel-dynamic";
import WhatsNewIntro from "../components/best-seller";


const BestSellerTemplate: FC = () => {
  return (
    <div className="">
            <WhatsNewIntro />
    
      <CarouselDynamic />
      <MostLovedThisWeek />
      <BeautyBarnBestsellers />
      <TopRatedInKorea />
    </div>
  );
};

export default BestSellerTemplate;