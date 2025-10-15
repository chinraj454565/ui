import OImage from "@/modules/common/components/o-image";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

interface SwiperCategoryCardProps {
  image: string;
  name: string;
  url: string;
}

const SwiperCategoryCard: FC<SwiperCategoryCardProps> = ({
  image,
  name,
  url,
}) => {
  return (
    <Link
      href={url}
      target="_blank"
      className="w-[220px] h-[220px] block bg-white shadow-faint rounded-lg"
    >
      <Image
        src={image}
        alt={`Shop ${name} category`}
        width={220}
        height={220}
        className="w-full object-cover rounded-t-lg h-[220px] rounded-lg"
      />
      <p className="text-sm font-medium text-center p-3">{name}</p>
    </Link>
  );
};

export default SwiperCategoryCard;
