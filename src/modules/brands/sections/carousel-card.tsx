import OImage from "@/modules/common/components/o-image";
import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";

interface CarouselCardProps {
  image: string;
  link: string;
  alt: string;
}

const CarouselCard: FC<CarouselCardProps> = ({ image, link, alt }) => {
  return (
    <Link
      href={link}
      target="_blank"
      className="block w-full h-full rounded-lg overflow-hidden transition-all duration-300 "
    >
      <OImage
        src={image}
        alt={alt}
        width={1240}
        height={296}
        className="w-full h-full  rounded-lg"
      />
    </Link>
  );
};

export default CarouselCard;
