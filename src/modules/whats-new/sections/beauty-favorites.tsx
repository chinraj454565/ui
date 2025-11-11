"use client";

import OImage from "@/modules/common/components/o-image";
import SectionHeading from "@/modules/landing/components/section-heading";
import React from "react";

interface BrandCardProps {
  name: string;
  description: string;
  imageUrl: string;
}

const BRAND_DATA: BrandCardProps[] = [
  {
    name: "MEDICUBE",
    description: "Where Science Meets K-Beauty for Proven Skincare Results",
    imageUrl: "/images/medicube_jelly_cream.png",
  },
  {
    name: "AXIS-Y",
    description: "Where Science Meets K-Beauty for Proven Skincare Results",
    imageUrl: "/images/axis-y_products.png",
  },
  {
    name: "SKIN1004",
    description: "Where Science Meets K-Beauty for Proven Skincare Results",
    imageUrl: "/images/skin1004_centella_line.png",
  },
];

const BeautyFavorites = () => {
  return (
    <div className="max-w-[1265px] mx-auto px-4 md:px-0 mt-32 md:mt-40">
      <SectionHeading title="Discover New Beauty Favorites" />

      <div className="relative flex items-center">
        <div className="flex space-x-5 overflow-x-auto hide-scrollbar">
          {BRAND_DATA.map((brand) => (
            <div
              key={brand.name}
              className="flex-shrink-0 w-[390px] h-[422px] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
            >
              <div className="relative w-full h-[318px] bg-gray-100">
                <OImage
                  src={brand.imageUrl}
                  alt={`${brand.name} products`}
                  width={390}
                  height={318}
                  className="w-full h-full aspect-[390/318] rounded-t-[10px]"
                  notModal
                />
              </div>

              <div className="h-[104px] bg-[#FCE1D3] p-5 rounded-b-[10px]">
                <h3 className="font-['DM Sans'] text-[22px] font-medium leading-7 text-black mb-1">
                  {brand.name}
                </h3>

                <p className="font-['DM Sans'] text-base font-light leading-[21px] text-black">
                  {brand.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 w-[50px] h-[50px] bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow duration-300" />
      </div>
    </div>
  );
};

export default BeautyFavorites;
