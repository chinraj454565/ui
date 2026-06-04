import { kyApi } from "@/api/ky-api";
import ProductTemplate from "@/modules/product/templates";
import { JsonLd } from "@/modules/seo/json-ld";
import { createMetadata } from "@/modules/seo/metadata";
import { IProduct } from "@/modules/types/product";
// import { handler } from "@tailwindcss/line-clamp"
import { Metadata } from "next";
import { notFound } from "next/navigation";
import type { FC } from "react";
import { BreadcrumbList, Product, WithContext } from "schema-dts";

interface ProductPageProps {
  params: Promise<{
    handler: string;
  }>;
}

// export const generateStaticParams = async () => {
//   const products = await kyApi.product.all()
//   return products?.data?.map((product) => ({ handler: product.handle })) || []
// }

export const generateMetadata = async ({
  params,
}: ProductPageProps): Promise<Metadata> => {
  const { handler } = await params;
  const product = await kyApi.product.one(handler);

  return createMetadata({
    title: product?.data?.metaTitle || product?.data?.title || "",
    description:
      product?.data?.metaDescription || product?.data?.description || "",
  });
};

const ProductPage: FC<ProductPageProps> = async ({ params }) => {
  const { handler } = await params;
  const product = await kyApi.product.one(handler);

  if (!product?.data) {
    return notFound();
  }

  const productJsonLd: WithContext<Product> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product?.data?.title,
    description: product?.data?.description as string,
    image:
      process.env.NEXT_PUBLIC_ASSETS_URL +
      (product?.data?.thumbnail || product?.data?.images?.[0]),
    brand: product?.data?.brand?.title,
    category: product?.data?.productCategories?.[0]?.category?.name,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingCount: product?.data?.reviews?.length || 0,
      ratingValue: product?.data?.averageRating || 0,
    },

    offers: {
      "@type": "Offer",
      price: product?.data?.variants?.[0]?.currentPrice,
      priceCurrency: "INR",
    },
    review: product?.data?.reviews?.map((review) => ({
      "@type": "Review",
      datePublished: new Date(review.createdAt).toISOString(),
      author: review.firstName + " " + review.lastName,
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
      },
      reviewBody: review.comment,
    })),
  };

  const breadcrumbJsonLd: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: product?.data?.breadCrumbs?.map((breadcrumb, index) => ({
      "@type": "ListItem",
      "@id":
        process.env.NEXT_PUBLIC_BASE_URL +
        "/product-category/" +
        breadcrumb.handle,
      position: index + 1,
      name: breadcrumb.label,
      item:
        process.env.NEXT_PUBLIC_BASE_URL +
        "/product-category/" +
        breadcrumb.handle,
    })),
  };

  return (
    <div className=" mb-6">
      <ProductTemplate handler={handler} product={product?.data as IProduct} />
      <JsonLd code={productJsonLd} />
      <JsonLd code={breadcrumbJsonLd} />
    </div>
  );
};

export default ProductPage;
