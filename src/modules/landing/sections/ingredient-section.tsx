"use client";
import { FC, useState } from "react";
import { default as DSwiper } from "swiper";
import IngredientCard from "../components/ingredient-card";
import SectionHeading from "../components/section-heading";
import { ingredients } from "../data/ingredients";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";

interface IngredientSectionProps {}

const IngredientSection: FC<IngredientSectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const { data } = useDynamicLink({ slug: "web-shop-by-ingredients" });
  return (
    <div className="container ">
      <div className="flex items-center  justify-between">
        <SectionHeading title={data?.data?.title || "Shop by Ingredients"} />
      </div>
      <div className="grid grid-cols-2  lg:grid-cols-4  gap-x-4 gap-y-12 mt-10 md:mt-16">
        {data?.data?.links?.map((ingredient, index) => (
          <IngredientCard key={index} ingredient={ingredient} />
        ))}
      </div>
    </div>
  );
};

export default IngredientSection;
