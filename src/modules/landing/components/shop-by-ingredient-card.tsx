import OImage from "@/modules/common/components/o-image";
import { Button } from "@mantine/core";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";
import { LuArrowRight } from "react-icons/lu";

interface ShopByIngredientCardProps {
  image: string;
  url: string;
  showCta?: boolean;
}

const ShopByIngredientCard: FC<ShopByIngredientCardProps> = ({
  image,
  url,
  showCta = true,
}) => {
  return (
    <Link
      href={url}
      target="_blank"
      className="w-[360px] block bg-white relative shadow-xl rounded-lg"
      prefetch={false}
    >
      {image.includes("https://") ? (
        <Image
          src={image}
          alt={`${image} image`}
          width={360}
          height={360}
          quality={60}
          className="w-[360px] h-[360px] object-cover rounded-t-lg"
        />
      ) : (
        <OImage
          src={image}
          alt={`${image} image`}
          width={360}
          height={360}
          quality={60}
          className="w-[360px] h-[360px] object-cover rounded-t-lg"
        />
      )}

      {showCta && (
        <Button
          className="!w-[60px] !py-2"
          radius="xl"
          size="xs"
          aria-label="Go to offer page"
          style={{
            position: "absolute",
            bottom: "12px",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <LuArrowRight size={19} strokeWidth={3} />
        </Button>
      )}
    </Link>
  );
};

export default ShopByIngredientCard;
