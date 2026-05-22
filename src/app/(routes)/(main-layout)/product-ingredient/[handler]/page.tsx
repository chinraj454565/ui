import IngredientTemplate from "@/modules/ingredients/templates/single";
import type { FC } from "react";

interface PageProps {
  params: Promise<{
    handler: string;
  }>;
}

const Page: FC<PageProps> = async ({ params }) => {
  const { handler } = await params;
  // const bannerResponse = await getBanner(BannerEntity.INGREDIENT, handler);
  // const banners = bannerResponse.data || [];

  return (
    <>
      <IngredientTemplate handler={handler} />
    </>
  );
};

export default Page;
