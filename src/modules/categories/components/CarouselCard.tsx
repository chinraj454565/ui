import OImage from "@/modules/common/components/o-image";
import { useMediaQuery } from "@mantine/hooks";
import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";

interface CarouselCardProps {
  image: string;
  link: string;
  alt: string;
}

const CarouselCard: FC<CarouselCardProps> = ({ image, link, alt }) => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  const imageWidth = isMobile ? 1911 : 1784;
  const imageHeight = isMobile ? 672 : 672;

  return (
    <Link
      href={link}
      target="_blank"
      className="block w-full h-full rounded-lg overflow-hidden transition-all duration-300 "
    >
      {image.includes("https://") ? (
        <Image
          src={image}
          alt={alt}
          width={imageWidth}
          height={imageHeight}
          className="w-full h-full  aspect-[1/1] md:aspect-[1784/672] rounded-lg"
        />
      ) : (
        <OImage
          src={image}
          alt={alt}
          width={imageWidth}
          height={imageHeight}
          className="w-full h-full  aspect-[1/1] md:aspect-[1784/672] rounded-lg"
          notModal
        />
      )}
    </Link>
  );
};

export default CarouselCard;
