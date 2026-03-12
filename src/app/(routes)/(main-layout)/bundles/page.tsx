import { getBanner } from "@/modules/banners/queries/get-banner";
import BundlesTemplate from "@/modules/bundles/templates";
import CategoryBanner from "@/modules/categories/components/banner";
import CategoryDetail from "@/modules/categories/components/category-detail";
import { BannerEntity } from "@/modules/types/banner";
import type { FC } from "react";

const BundlesPage: FC = async () => {
  const handler = "bundles ";

  const bannerResponse = await getBanner(BannerEntity.TAG, handler);
  const banner = bannerResponse.data;

  return (
    <>
      {/* <CategoryDetail handle={handler} />
      {Array?.isArray(banner) && banner?.length > 0 && (
        <CategoryBanner banner={banner ?? []} />
      )} */}
      <BundlesTemplate />
    </>
  );
};

export default BundlesPage;
