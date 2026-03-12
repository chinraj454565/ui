import OImage from "@/modules/common/components/o-image";
import Image from "next/image";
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
      <div className="h-[217px] relative ">
        <OImage src={image} alt={name} width={240} height={200} />
        {/* Overlay */}
        {/* <div className='absolute inset-0 bg-black/25 '></div> */}
      </div>
      <div className="p-4 text-center">
        <p className="text-base font-medium leading-none font-dmSans">{name}</p>

        {/* {desc && (
          <p className='text-base font-semibold  mt-1 leading-snug'>{desc}</p>
        )} */}
      </div>
    </Link>
  );
};

export default SwiperSkinCareCard;
