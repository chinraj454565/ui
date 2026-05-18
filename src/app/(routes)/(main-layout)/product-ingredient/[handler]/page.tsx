import IngredientTemplate from "@/modules/ingredients/templates/single";
import type { FC } from "react";
import { getBanner } from "@/modules/banners/queries/get-banner";
import { BannerEntity } from "@/modules/types/banner";

interface PageProps {
  params: {
    handler: string;
  };
}

const Page: FC<PageProps> = async ({ params }) => {
  const { handler } = params;
  const bannerResponse = await getBanner(BannerEntity.INGREDIENT, handler);
  const banners = bannerResponse.data || [];

  return (
    <>
      <IngredientTemplate handler={handler} />
    </>
  );
};

export default Page;
