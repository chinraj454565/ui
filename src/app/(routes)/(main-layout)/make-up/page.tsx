import { getBanner } from "@/modules/banners/queries/get-banner";
import CategoryBanner from "@/modules/categories/components/banner";
import CategoryDetail from "@/modules/categories/components/category-detail";
import MakeUpTemplate from "@/modules/make-up/templates";
import { BannerEntity } from "@/modules/types/banner";
import type { FC } from "react";

const MakeUpBannerPage: FC = async () => {
  const handler = "makeup-tools";

  const bannerResponse = await getBanner(BannerEntity.CATEGORY, handler);
  const banner = bannerResponse.data;

  console.log("MakeUp banner data:", JSON.stringify(bannerResponse, null, 2));

  return (
    <>
      {/* <CategoryDetail handle={handler} />
      {Array?.isArray(banner) && banner?.length > 0 && (
        <CategoryBanner banner={banner ?? []} />
      )} */}
      <MakeUpTemplate />
    </>
  );
};

export default MakeUpBannerPage;
