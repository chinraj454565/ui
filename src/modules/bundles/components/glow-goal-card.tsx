import Image from "next/image";
import Link from "next/link";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";
import { useState } from "react";

interface GlowGoalCardProps {
  image: string;
  title: string;
  url: string;
}

function GlowGoalCard({ image, title, url }: GlowGoalCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div className="relative w-[370px] h-[355px]">
      {/* Image Wrapper */}
      <div className="w-full h-[300px] rounded-[10px] border border-[#C5C5C5] overflow-hidden relative">
        
        {/* Skeleton until image loads */}
        {!imgLoaded && (
          <Skeleton height={300} width="100%" radius={10} className="absolute inset-0" />
        )}

        <Image
          src={image || "/placeholder.png"}
          alt={title || "Glow Goal"}
          width={370}
          height={300}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            imgLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoadingComplete={() => setImgLoaded(true)}
        />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70 rounded-[10px]" />
      </div>

      {/* Title */}
      <h3 className="absolute top-[259px] left-1/2 -translate-x-1/2 text-white text-[22px] font-dmSans font-semibold text-center w-[90%] leading-tight break-words">
        {title || ""}
      </h3>

      {/* Button */}
      <Link
        href={url || "#"}
        className="absolute top-[303px] left-1/2 -translate-x-1/2 w-[141px] h-[42px] 
        border border-[#962E3C] rounded-[5px] flex items-center justify-center bg-white"
      >
        <span className="text-[#962E3C] font-dmSans font-semibold text-[16px]">
          Shop Now
        </span>
      </Link>
    </div>
  );
}

export default GlowGoalCard;
