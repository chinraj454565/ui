import { getBanner } from "@/modules/banners/queries/get-banner";
import { getBrand } from "@/modules/brands/queries/get-brand";
import BrandsSearchTemplate from "@/modules/brands/templates/search";
import BannerSwiper from "@/modules/common/components/banner/banner-swiper";
import { BannerEntity } from "@/modules/types/banner";
import type { FC } from "react";

interface BrandsPageProps {
  params: Promise<{
    handler: string;
  }>;
}

const BrandsPage: FC<BrandsPageProps> = async ({ params }) => {
  const { handler } = await params;
  const banners = await getBanner(BannerEntity.BRAND, handler);
  const brand = await getBrand(handler);

  return (
    <>
      <h1 className="text-2xl  text-center my-6 mb-2 capitalize text-[#AE235B] font-bold">
        {brand?.data?.title}
      </h1>
      {Array?.isArray(banners?.data) && banners?.data?.length > 0 && (
        <BannerSwiper banners={banners?.data ?? []} />
      )}
      <BrandsSearchTemplate
        // banner={banners?.data}
        brands={handler}
        brand={brand?.data}
      />
    </>
  );
};

export default BrandsPage;
