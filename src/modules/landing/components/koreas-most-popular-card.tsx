import Image from "next/image";
import Link from "next/link";

interface KoreasMostPopularCardProps {
  image: string;
  title: string;
  description: string;
  url: string;
}

export const KoreasMostPopularCard = ({
  image,
  title,
  description,
  url,
}: KoreasMostPopularCardProps) => {
  return (
    <Link href={url} target="_blank" rel="noopener noreferrer">
      <Image
        src={process.env.NEXT_PUBLIC_ASSETS_URL + "/" + image}
        alt={title}
        width={782}
        height={1052}
        quality={60}
        className="w-full h-full object-cover rounded-lg mb-5 md:mb-0 cursor-pointer"
      />
    </Link>
  );
};
