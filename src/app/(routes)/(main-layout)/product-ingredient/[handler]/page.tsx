import { getBanner } from "@/modules/banners/queries/get-banner";
import CategoryBanner from "@/modules/categories/components/banner";
import CategoryTemplate from "@/modules/categories/templates/single";
import { BannerEntity } from "@/modules/types/banner";
import type { FC } from "react";
// import { Metadata } from "next"

interface PageProps {
  params: {
    handler: string;
  };
}

// export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
//   const handler = params.handler || "Product Tag";
//   return {
//     title: handler,
//   };
// }

const Page: FC<PageProps> = async ({ params }) => {
  const { handler } = params;
  const bannerResponse = await getBanner(BannerEntity.CATEGORY, handler);
  const banner = bannerResponse.data;
  console.log("Category page, banner", bannerResponse);
  return (
    <>
      {/* {banner && <CategoryBanner banner={banner} />} */}
      <CategoryTemplate
        type="products"
        handler={handler}
        // banner={banner || undefined}
      />
    </>
  );
};

export default Page;
