import OImage from "@/modules/common/components/o-image";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

interface BrandCardProps {
  name: string;
  image: string;
  url: string;
}

const BrandCard: FC<BrandCardProps> = ({ name, image, url }) => {
  return (
    <Link href={url} className="block group">
      <div className="bg-white rounded-lg shadow flex items-center justify-center p-4 hover:shadow-lg transition-shadow duration-300 group-hover:border-gray-300">
        <OImage
          src={image}
          alt={name}
          width={100}
          height={100}
          className="w-[100px] h-[50px] object-contain group-hover:scale-105 transition-transform duration-300"
          quality={60}
        />
      </div>
    </Link>
  );
};

export default BrandCard;
