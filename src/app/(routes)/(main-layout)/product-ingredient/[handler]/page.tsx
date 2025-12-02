import { getBanner } from "@/modules/banners/queries/get-banner";
import IngredientBanner from "@/modules/ingredients/components/banner";
import IngredientTemplate from "@/modules/ingredients/templates/single";
import { BannerEntity } from "@/modules/types/banner";
import type { FC } from "react";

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
      {/*{banners?.length > 0 && <IngredientBanner banners={banners} />}*/}
      <IngredientTemplate handler={handler} banners={banners} />
    </>
  );
};

export default Page;
