"use client";

import { FC } from "react";
import CarouselDynamic from "../sections/carousel-dynamic";
import WhatsNewIntro from "@/modules/whats-new/components/what-new-intro";
import SearchBoilerplate from "@/modules/search/templates/search";
import TopCategorySection from "../sections/whats-new-top-category";
import BeautyFavorites from "../sections/BeautyFavorites";

const WhatsNewTemplate: FC = () => {
  return (
    <div className="">
      {/* Top Section */}
      <WhatsNewIntro />
      <CarouselDynamic />
      <TopCategorySection />
      <BeautyFavorites />
      {/* <div className="container mt-12 mb-4 flex justify-center">
        <h2 className="text-xl md:text-2xl font-bold">New Products</h2>
      </div> */}
      {/*Show search results (same as /search?sortBy=new page) */}
      {/* <div className="container mt-10">
        <SearchBoilerplate
          sortBy="new"
          categories={undefined}
          collections={undefined}
          attributes={undefined}
          minPrice={undefined}
          maxPrice={undefined}
          minRating={undefined}
          brands={undefined}
          page="1"
          limit="20"
        />
      </div> */}
    </div>
  );
};

export default WhatsNewTemplate;
