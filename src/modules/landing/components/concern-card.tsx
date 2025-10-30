import { cn } from "@/libs/cn";
import { Button } from "@mantine/core";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";
import { LuArrowRight } from "react-icons/lu";

interface ConcernCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  backgroundColor: string;
  oreintation: "vertical" | "horizontal";
}

const ConcernCard: FC<ConcernCardProps> = ({
  title,
  description,
  image,
  link,
  backgroundColor,
  oreintation,
}) => {
  return (
    <Link
      href={link}
      className={cn(
        "group  rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100",
        backgroundColor,
        oreintation === "vertical" && "flex flex-col",
        oreintation === "horizontal" && "flex flex-row"
      )}
    >
      {/* Content */}
      <div className="p-4 mb-1">
        <h3 className="font-bold text-md md:text-xl text-gray-900 mb-1 group-hover:text-gray-700 transition-colors whitespace-nowrap">
          {title}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-2">
          {description}
        </p>
        <Button
          className="!w-[60px] !py-2"
          radius="xl"
          size="xs"
          aria-label={`Read more about ${title}`}
        >
          <LuArrowRight size={19} />
        </Button>
      </div>
      <div>
        <Image
          src={image}
          alt={title}
          width={300}
          height={199}
          className="h-[199px] object-cover"
        />
      </div>
    </Link>
  );
};

export default ConcernCard;
