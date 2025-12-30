import OImage from "@/modules/common/components/o-image";
import Link from "next/link";
import { FC } from "react";

interface SwiperSkinCareCardProps {
  image: string;
  name: string;
  url: string;
  desc?: string;
}

const SwiperSkinCareCard: FC<SwiperSkinCareCardProps> = ({
  image,
  name,
  url,
}) => {
  return (
    <Link
      href={url}
      target="_blank"
      className="
        w-[224px]
        h-[277px]
        block
        bg-white
        overflow-hidden
        shadow-faint
        border border-[#E5E5E5]
        rounded-b-[10px]
      "
    >
      {/* IMAGE — radius only on TOP */}
      <div
        className="
          h-[217px]
          overflow-hidden
          rounded-tl-[10px]
          rounded-tr-[10px]
        "
      >
        <OImage
          src={image}
          alt={name}
          width={224}
          height={217}
          className="h-full w-full object-cover"
        />
      </div>

      {/* TEXT — radius only on BOTTOM */}
      <div
        className="
          h-[60px]
          flex items-center justify-center
          border-t border-[#C5C5C5]
          rounded-bl-[10px]
          rounded-br-[10px]
          px-2
        "
      >
        <p
          className="
            font-dmSans
            text-[16px]
            font-normal
            leading-[1]
            tracking-[0]
            text-center
            text-[#000000]
            line-clamp-2
          "
        >
          {name}
        </p>
      </div>
    </Link>
  );
};

export default SwiperSkinCareCard;
