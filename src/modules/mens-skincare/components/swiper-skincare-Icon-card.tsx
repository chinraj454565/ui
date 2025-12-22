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
  desc,
}) => {
  return (
    <Link
      href={url}
      target="_blank"
      className="w-[223px] h-[270px] block bg-white overflow-hidden shadow-faint rounded-lg"
    >
      {/* FIXED IMAGE BOX */}
      <div className="w-[223px] h-[217px] relative overflow-hidden rounded-t-lg">
        <OImage
          src={image}
          alt={name}
          width={223}
          height={217}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 text-center">
        <p className="text-base font-medium leading-none font-dmSans">
          {name}
        </p>
      </div>
    </Link>
  );
};

export default SwiperSkinCareCard;
