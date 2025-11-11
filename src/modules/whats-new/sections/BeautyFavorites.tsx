// components/BeautyFavorites.tsx
// import { ArrowRight } from "lucide-react";
import SectionHeading from "@/modules/landing/components/section-heading";
import Image from "next/image";
import React from "react";

// Define the structure for each brand card
interface BrandCardProps {
  name: string;
  description: string;
  imageUrl: string;
}

const BRAND_DATA: BrandCardProps[] = [
  {
    name: "MEDICUBE",
    description: "Where Science Meets K-Beauty for Proven Skincare Results",
    // Replace with your actual image paths
    imageUrl: "/images/medicube_jelly_cream.png",
  },
  {
    name: "AXIS-Y",
    description: "Where Science Meets K-Beauty for Proven Skincare Results",
    // Replace with your actual image paths
    imageUrl: "/images/axis-y_products.png",
  },
  {
    name: "SKIN1004",
    description: "Where Science Meets K-Beauty for Proven Skincare Results",
    // Replace with your actual image paths
    imageUrl: "/images/skin1004_centella_line.png",
  },
];

const BrandCard: React.FC<BrandCardProps> = ({
  name,
  description,
  imageUrl,
}) => (
  // Group 951/952/953: width: 390px, height: 422px
  <div className="flex-shrink-0 w-[390px] h-[422px] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer">
    {/* Image Container: width: 390px, height: 318px */}
    <div className="relative w-full h-[318px] bg-gray-100">
      <Image
        src={imageUrl}
        alt={`${name} products`}
        fill
        sizes="(max-width: 768px) 100vw, 390px"
        style={{ objectFit: "cover" }}
        className="rounded-t-[10px]"
      />
    </div>

    {/* Text Box (Rectangle 292138): height: 104px, background: #FCE1D3 */}
    <div className="h-[104px] bg-[#FCE1D3] p-5 rounded-b-[10px]">
      {/* Brand Name (MEDICUBE/AXIS-Y/SKIN1004): font-size: 22px, font-weight: 500 */}
      <h3 className="font-['DM Sans'] text-[22px] font-medium leading-7 text-black mb-1">
        {name}
      </h3>
      {/* Description: font-size: 16px, font-weight: 300 */}
      <p className="font-['DM Sans'] text-base font-light leading-[21px] text-black">
        {description}
      </p>
    </div>
  </div>
);

const BeautyFavorites: React.FC = () => {
  return (
    <div className="max-w-[1265px] mx-auto px-4 md:px-0 mt-32 md:mt-40">
      <SectionHeading title="Discover New Beauty Favorites" />

      <div className="relative flex items-center">
        <div className="flex space-x-5 overflow-x-auto hide-scrollbar">
          {BRAND_DATA.map((brand) => (
            <BrandCard key={brand.name} {...brand} />
          ))}
        </div>

        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2">
          <button
            aria-label="Next Brands"
            className="w-[50px] h-[50px] bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow duration-300"
          ></button>
        </div>
      </div>
    </div>
  );
};

export default BeautyFavorites;
