import { getBanner } from "@/modules/banners/queries/get-banner";
import { getBrand } from "@/modules/brands/queries/get-brand";
import BrandsSearchTemplate from "@/modules/brands/templates/search";
import { BannerEntity } from "@/modules/types/banner";
import type { FC } from "react";

interface BrandsPageProps {
  params: {
    handler: string;
  };
}

const BrandsPage: FC<BrandsPageProps> = async ({ params }) => {
  const { handler } = params;
  const banner = await getBanner(BannerEntity.BRAND, handler);
  const brand = await getBrand(handler);

  return (
    <>
      <h1 className="text-2xl  text-center my-6 mb-2 capitalize text-[#AE235B] font-bold">
        {brand?.data?.title}
      </h1>
      <BrandsSearchTemplate
        // banner={banner?.data}
        brands={handler}
        brand={brand?.data}
      />
    </>
  );
};

export default BrandsPage;
