// "use client"
// import { buttonColors } from "@/components/data/bg-color"
// import { getAsset } from "@/libs/util"
// import { useBrands } from "@/modules/brands/queries/use-brands"
// import CustomSwiper from "@/modules/common/components/custom-swiper"
// import ProductCard from "@/modules/common/components/product-card/product-card"
// import ProductCardLoader from "@/modules/common/components/product-card/product-card-loader"
// import BadgeCustom from "@/modules/landing/components/badge-custom"
// import SectionHeading from "@/modules/landing/components/section-heading"
// import { useProducts } from "@/modules/product/queries/use-products"
// import SearchCard from "@/modules/search/components/search-card"
// import { Avatar } from "@mantine/core"
// import Link from "next/link"
// import { FC, useMemo, useState } from "react"
// import { default as DSwiper } from "swiper"

// interface ShopByDiscountSectionProps {}

// const ShopByDiscountSection: FC<ShopByDiscountSectionProps> = () => {
//   const [swiper, setSwiper] = useState<DSwiper | null>(null)
//   const [selectedDiscount, setSelectedDiscount] = useState(10)

//   const { products, isLoading } = useProducts({
//     limit: 50,
//     sort: "ordersCount:desc",
//     page: 1,
//   })

//   const calculateDiscount = (
//     currentPrice?: number,
//     originalPrice?: number
//   ): number | null => {
//     if (!currentPrice || !originalPrice || currentPrice >= originalPrice)
//       return null
//     return Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
//   }

//   const discountedData = products?.filter((product) => {
//     const firstVariant = product.variants?.[0]
//     const discount = calculateDiscount(
//       firstVariant?.currentPrice,
//       firstVariant?.originalPrice
//     )
//     return discount !== null && discount <= selectedDiscount
//   })

//   const productData =
//     discountedData && discountedData.length > 0 ? discountedData : []
//   return (
//     <div className='container pb-4 mb-14'>
//       <div className='rounded-lg'>
//         <div className='mb-2'>
//           <div className='flex justify-between items-center'>
//             <SectionHeading title='Shop By Discount' />
//           </div>
//         </div>
//         <div className='mt-4 flex flex-nowrap gap-2 overflow-x-auto'>
//                     <BadgeCustom
//             label='Upto 10% Off'
//             isActive={selectedDiscount == 10}
//             onClick={() => setSelectedDiscount(10)}
//           />
//           <BadgeCustom
//             label='Upto 15% Off'
//             isActive={selectedDiscount == 15}
//             onClick={() => setSelectedDiscount(15)}
//           />
//           <BadgeCustom
//             label='Upto 20% Off'
//             isActive={selectedDiscount == 20}
//             onClick={() => setSelectedDiscount(20)}
//           />
//                     <BadgeCustom
//             label='Upto 25% Off'
//             isActive={selectedDiscount == 25}
//             onClick={() => setSelectedDiscount(25)}
//           />
//           <BadgeCustom
//             label='Upto 30% Off'
//             isActive={selectedDiscount == 30}
//             onClick={() => setSelectedDiscount(30)}
//           />
//                     <BadgeCustom
//             label='Upto 40% Off'
//             isActive={selectedDiscount == 40}
//             onClick={() => setSelectedDiscount(40)}
//           />
//         </div>
//         <div className='flex flex-col md:flex-row h-auto md:h-[410px]'>
//           <div className='flex-1 w-full bg-white md:h-[410px] py-3 h-auto  max-h-[500px] lg:max-h-[450px] w-[180px] md:w-[199px]'>
//             <CustomSwiper
//               className='bg-white'
//               swiperSlideProps={{
//                 className: "w-[245px] py-2 px-1 !mr-3",
//               }}
//               id='shop-by-discount'
//               swiperOptions={{
//                 controller: {
//                   control: swiper,
//                 },
//                 onSwiper: (swiper) => {
//                   setSwiper(swiper)
//                 },
//                 spaceBetween: 12,
//               }}
//             >
//               {isLoading
//                 ? Array.from({ length: 10 }).map((_, index) => (
//                     <ProductCardLoader key={index} />
//                   ))
//                 : productData.map((product, index) => {
//                     const bgColor = buttonColors[index % buttonColors.length]
//                     return (
//                       <ProductCard
//                         product={product}
//                         key={index}
//                         bgColor={bgColor}
//                         heightClass='h-[200px]'
//                       />
//                     )
//                   })}
//             </CustomSwiper>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ShopByDiscountSection

"use client";

import { buttonColors } from "@/components/data/bg-color";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import ProductCard from "@/modules/common/components/product-card/product-card";
import ProductCardLoader from "@/modules/common/components/product-card/product-card-loader";
import BadgeCustom from "@/modules/landing/components/badge-custom";
import SectionHeading from "@/modules/landing/components/section-heading";
import { useDynamicProductGroups } from "@/modules/search/queries/use-dynamic-product-group";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
import { IProduct } from "@/modules/types/product";
import { FC, useEffect, useMemo, useState } from "react";
import { default as DSwiper } from "swiper";

/* ---------------- Discount Calculator ---------------- */
const calculateDiscount = (
  currentPrice?: number,
  originalPrice?: number
): number => {
  if (!currentPrice || !originalPrice) return 0;
  if (currentPrice >= originalPrice) return 0;

  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};


const GROUP_SLUG = "web-sale-shop-by-discount";

const ShopByDiscountSection: FC = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const [selectedDiscount, setSelectedDiscount] = useState(10);
  const [selectedListingSlug, setSelectedListingSlug] = useState<string>();

  /* ---------------- Get Tabs (Listings) ---------------- */
  const { data: groupData } = useDynamicProductGroups(GROUP_SLUG);

  const listings = groupData ?? [];

  /* Set first tab automatically */
  useEffect(() => {
    if (listings.length && !selectedListingSlug) {
      setSelectedListingSlug(listings[0].slug);
    }
  }, [listings, selectedListingSlug]);

  /* ---------------- Get Products by Listing Slug ---------------- */
  const { data: listingProducts, isLoading } =
    useDynamicProductListing(selectedListingSlug ?? "");

  /* Extract products from API response */
  const products: IProduct[] = useMemo(() => {
    return listingProducts?.data?.data?.products ?? [];
  }, [listingProducts]);

  /* ---------------- Discount Filter ---------------- */
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const variant = product?.variants?.[0];
      const discount = calculateDiscount(
        variant?.currentPrice,
        variant?.originalPrice
      );
      return discount !== null && discount <= selectedDiscount;
    });
  }, [products, selectedDiscount]);

  /* Hide section if no tabs created in CMS */
  if (!listings.length) return null;

  return (
    <div className="container pb-4 mb-14">
      <SectionHeading title="Shop By Discount" />

      {/* ---------- CMS Tabs ---------- */}
      <div className="mt-4 flex gap-2 overflow-x-auto">
        {listings.map((item: any) => (
          <BadgeCustom
            key={item.slug}
            label={item.title}
            isActive={selectedListingSlug === item.slug}
            onClick={() => setSelectedListingSlug(item.slug)}
          />
        ))}
      </div>

      {/* ---------- Discount Filter ---------- */}
      {/* <div className="mt-3 flex gap-2 overflow-x-auto">
        {[10, 15, 20, 25, 30, 40].map((d) => (
          <BadgeCustom
            key={d}
            label={`Upto ${d}% Off`}
            isActive={selectedDiscount === d}
            onClick={() => setSelectedDiscount(d)}
          />
        ))}
      </div> */}

      {/* ---------- Products Slider ---------- */}
      <div className="mt-6">
        <CustomSwiper
          id="shop-by-discount"
          swiperOptions={{
            controller: { control: swiper },
            onSwiper: setSwiper,
            spaceBetween: 12,
          }}
          swiperSlideProps={{
            className: "w-[245px] py-2 px-1 !mr-3",
          }}
        >
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <ProductCardLoader key={i} />
              ))
            : filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  bgColor={buttonColors[index % buttonColors.length]}
                  heightClass="h-[200px]"
                />
              ))}
        </CustomSwiper>
      </div>
    </div>
  );
};

export default ShopByDiscountSection;
