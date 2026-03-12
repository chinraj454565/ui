"use client";
import { cn } from "@/libs/cn";
import { IProduct } from "@/modules/types/product";
import { Anchor, Breadcrumbs, Divider } from "@mantine/core";
import Link from "next/link";
import { useEffect, useMemo, type FC } from "react";
import { LuChevronRight } from "react-icons/lu";
import ProductDescription from "../components/product-description";
import ProductDetail from "../components/product-detail";
import ProductImages from "../components/product-images";
import ProductProvider from "../provider/product-provider";

import AboutBrand from "../sections/about-brand";
import RelatedContent from "../sections/related-content";
import SimilarProducts from "../sections/bought-together";
import { useKlaviyo } from "@/modules/common/hooks/use-klaviyo";
import RealCustomerMedia from "../sections/review-media";
import ReviewSlider from "../sections/customer-review";
import { usePixel } from "@/modules/pixel/hooks/use-pixel";
import { useGTM } from "@/modules/gtm/use-gtm";
// import Reviews from "@/modules/oldProduct/sections/reviews";
import Reviews from "../sections/reviews";
import { useUmami } from "@/modules/common/hooks/use-umami";
interface ProductTemplateProps {
  handler: string;
  product: IProduct;
}

const ProductTemplate: FC<ProductTemplateProps> = ({ handler, product }) => {
  const { trackViewedProduct } = useKlaviyo();
  const { trackViewedProduct: trackViewedProductUmami } = useUmami();
  const { track } = usePixel();
  const { trackViewItem } = useGTM();
  const breadCrumbsItems = useMemo(() => {
    const items: { label: string; href: string; disabled?: boolean }[] = [];

    if (product?.breadCrumbs) {
      product.breadCrumbs.forEach((breadcrumb) => {
        items.push({
          label: breadcrumb.label,
          href: `/product-category/${breadcrumb.handle}`,
        });
      });
    }

    items.push({
      label: product?.title,
      href: `/product/${product?.handle}`,
      disabled: true,
    });

    return items;
  }, [product?.breadCrumbs, product?.title, product?.handle]);

  // useEffect(() => {
  //   trackViewedProduct(product);
  // }, [trackViewedProduct, product]);
  
  useEffect(() => {
    if (product) {
      trackViewedProduct(product);
      trackViewedProductUmami(product);
    }
  }, [trackViewedProduct, trackViewedProductUmami, product]);

  useEffect(() => {
    trackViewItem(product);
  }, [trackViewItem, product]);

  useEffect(() => {
    track("ViewContent", {
      value: product?.variants?.[0]?.currentPrice,
      currency: "INR",
      content_ids: [`variant_${product?.variants?.[0]?.id}`],
      content_name: product?.title,
      content_type: "product",
      product_category: product?.productCategories?.map(
        (cat) => cat.category?.name,
      ),

      stock_status: product?.variants?.[0]?.inventoryQuantity
        ? "in stock"
        : "out of stock",
      // time_spent: ... // You need to implement time tracking logic separately
    });
  }, [
    product?.id,
    product?.productCategories,
    product?.title,
    product?.variants,
    track,
  ]);

  return (
    <ProductProvider product={product} variant={product?.variants[0]}>
      <div className="container my-5">
        <div className="w-full overflow-x-auto md:overflow-visible no-scrollbar">
          <Breadcrumbs
            separator={<LuChevronRight size={16} />}
            classNames={{
              root: "flex-nowrap md:flex-wrap flex gap-1 text-sm w-max md:w-full",
              separator: "text-gray-400",
            }}
          >
            {breadCrumbsItems.map((item) => (
              <Anchor
                component={Link}
                key={item.label}
                href={item.disabled ? "#" : item.href}
                className={cn(
                  "text-xs whitespace-nowrap md:whitespace-normal break-words md:break-words max-w-full md:max-w-[95%] text-ellipsis leading-snug line-clamp-3",
                  item.disabled ? "text-gray-500 hover:no-underline" : "",
                )}
              >
                {item.label}
              </Anchor>
            ))}
          </Breadcrumbs>
        </div>
      </div>

      <div className="container hidden lg:block">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* LEFT COLUMN - sticky */}
          <div className="lg:w-1/2 xl:w-[42%] lg:sticky lg:top-40 self-start">
            <ProductImages />
          </div>

          {/* RIGHT COLUMN - scrollable */}
          <div className="lg:w-1/2 xl:w-[58%]">
            <ProductDetail />
            <div className="mt-6">
              <ProductDescription />
            </div>
          </div>
        </div>
      </div>

      <div className="container block lg:hidden">
        <div className="grid lg:grid-cols-2  px-0 md:px-4 gap-2 grid-cols-1">
          <ProductImages />
          <ProductDetail />
        </div>
        <div className="lg:w-1/2 lg:ml-auto">
          <ProductDescription />
        </div>
      </div>

      <div className="container">
        {/* <CompareProduct /> */}
        <SimilarProducts productId={product?.id} />

        <Divider className="my-4 block md:hidden" id="related" />
        {/* <Questions /> */}
        <RelatedContent />
        <Reviews handler={handler} />
        {/* <Divider className="my-8 hidden lg:block" /> */}
        {/* <RealCustomerMedia /> */}

        {/* <Reallife /> */}
        {/* <Divider className='mt-10' /> */}
        {product?.brand && <AboutBrand handle={handler} />}
      </div>
    </ProductProvider>
  );
};

export default ProductTemplate;
