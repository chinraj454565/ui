"use client" 
import OImage from "@/modules/common/components/o-image";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import Image from "next/image";

const SaleBanner = () => {
  const { data } = useDynamicLink({
    slug: "web-sale-above-top-offer",
  });
  const firstLink = data?.data?.links?.[0];
  const imageUrl = firstLink?.image ?? "";
  
  return (
    <div className="w-full aspect-[1240/296] transition-all duration-300 rounded-lg container mt-5">
      <OImage
        src={imageUrl}
        alt="Sale Banner"
        width={1240}
        height={296}
        className="w-full h-full object-cover rounded-lg"
      />
    </div>
  );
};


export default SaleBanner;
