"use client";

import { FC } from "react";
import MostLovedThisWeek from "../sections/most-loved-this-week";
import BeautyBarnBestsellers from "../sections/beauty-barn-bestsellers";
import TopRatedInKorea from "../sections/top-rated-in-korea";


const BestSellerTemplate: FC = () => {
  return (
    <div className="">
      <MostLovedThisWeek />
      <BeautyBarnBestsellers />
      <TopRatedInKorea />
    </div>
  );
};

export default BestSellerTemplate;