import { IDynamicLink } from "@/api/clients/DynamicLinkClient";
import { cn } from "@/libs/cn";
import OImage from "@/modules/common/components/o-image";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

interface IngredientCardProps {
  ingredient: IDynamicLink;
  className?: string;
}

const IngredientCard: FC<IngredientCardProps> = ({ ingredient, className }) => {
  return (
    <Link
      href={ingredient.url}
      style={{
        background: ingredient?.metadata?.color,
      }}
      className={cn(
        "ingredient-card rounded-lg flex items-center relative justify-between shadow p-2 md:p-3 lg:p-5  lg:mt-0",
        className,
      )}
    >
      <div className="max-w-[60%]">
        <p className="text-xs md:text-xl text:sm font-bold">
          {ingredient.text}
        </p>
        <p className="text-[8px] md:text-sm font-medium">
          {ingredient.metadata?.description}
        </p>
      </div>
      {ingredient?.image?.includes("https://") ? (
        <Image
          src={ingredient.image}
          alt={`${ingredient.text} image`}
          width={150}
          height={150}
          loading="lazy"
          quality={60}
          className="w-[90px] lg:w-[150px] lg:h-[150px] absolute right-0 -top-[30px] lg:-top-[60px] h-[90px] md:w-[120px] md:h-[120px] object-contain"
        />
      ) : (
        <OImage
          src={ingredient?.image}
          alt={`${ingredient.text} image`}
          width={150}
          height={150}
          quality={60}
          className="w-[90px] lg:w-[150px] lg:h-[150px] absolute right-0 -top-[30px] lg:-top-[60px] h-[90px] md:w-[120px] md:h-[120px] object-contain"
        />
      )}
    </Link>
  );
};

export default IngredientCard;
