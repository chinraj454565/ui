import Link from "next/link";
import { FC } from "react";
import SectionHeading from "../components/section-heading";
import Image from "next/image";

const mustHave = [
  {
    id: 1,
    image: "static-images/korea-most-popular/1-Time-Deals.png",
    title: "Time Deals",
    description: "Boosts collagen & smooths fine lines.",
    url: "/sale",
  },
  {
    id: 2,
    image: "static-images/korea-most-popular/2-New-Arrivals.png",
    title: "New Arrivals",
    description: "Boosts collagen & smooths fine lines.",
    url: "/product-tag/new-arrivals",
  },
  {
    id: 3,
    image: "static-images/korea-most-popular/3-Curated-Duos.png",
    title: "Curated Duos",
    description: "Boosts collagen & smooths fine lines.",
    url: "/product-tag/k-beauty-best-power-duos",
  },
];

interface MustHaveSectionProps {}

const MustHaveSection: FC<MustHaveSectionProps> = () => {
  // const { data } = useDynamicLink({ slug: "web-shop-by-ingredients" });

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
            <Image
              src={process.env.NEXT_PUBLIC_ASSETS_URL + "/" + item.image}
              alt={item.title}
              width={782}
              height={1052}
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
