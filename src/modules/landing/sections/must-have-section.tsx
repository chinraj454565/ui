import Image from "next/image";
import Link from "next/link";
import { FC } from "react";
import SectionHeading from "../components/section-heading";
import OImage from "@/modules/common/components/o-image";

const mustHave = [
  {
    id: 1,
    image: "static-images/must-have/1.jpg",
    title: "Vitamin C Serum",
    description: "Boosts collagen & smooths fine lines.",
    url: "/product/isntree-hyaluronic-acid-watery-sun-gel-spf-50-pa-50ml",
  },
  {
    id: 2,
    image: "static-images/must-have/2.jpg",
    title: "Vitamin C Serum",
    description: "Boosts collagen & smooths fine lines.",
    url: "/search?q=&sortBy=new",
  },
  {
    id: 3,
    image: "static-images/must-have/3.jpg",
    title: "Vitamin C Serum",
    description: "Boosts collagen & smooths fine lines.",
    url: "/product/brightening-trio",
  },
];

interface MustHaveSectionProps {}

const MustHaveSection: FC<MustHaveSectionProps> = () => {
  return (
    <div className="container mt-4 md:mt-10">
      <div className="flex items-center justify-between">
        <SectionHeading title={"Korea's Most Popular"} />
      </div>

      <div className="md:grid md:grid-cols-3 gap-6 lg:gap-8 mt-3">
        {mustHave.map((item) => (
          <Link
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <OImage
              src={item.image}
              alt={item.title}
              width={1000}
              height={1000}
              quality={60}
              className="w-full h-full object-cover rounded-lg mb-5 md:mb-0 cursor-pointer"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MustHaveSection;
