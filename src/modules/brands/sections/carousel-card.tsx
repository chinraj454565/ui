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
      <Image
        src={image}
        alt={alt}
        width={1911}
        height={672}
        className="w-full h-full  rounded-lg"
      />
    </Link>
  );
};

export default CarouselCard;
