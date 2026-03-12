// "use client";

// import { useEffect, useMemo, useState } from "react";
// import CustomSwiper from "@/modules/common/components/custom-swiper";
// import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader";
// import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card";
// import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
// import BadgeCustom from "@/modules/landing/components/badge-custom";
// import SectionHeading from "@/modules/landing/components/section-heading";
// import { default as DSwiper } from "swiper";
// import { IProduct } from "@/modules/types/product";

// export interface IProductVariant {
//   id: string;
//   productId: string;
//   title: string;
//   currentPrice: number;
//   originalPrice: number;
//   availableForSale: boolean;
//   stock: number;
//   inventoryQuantity: number;
// }

// const ShopByDiscountSection = () => {
//   const [swiper, setSwiper] = useState<DSwiper | null>(null);
//   const [selectedTag, setSelectedTag] = useState<string | null>(null);

//   const { data, isLoading } = useDynamicLink({
//     slug: "web-whats-new-above-skincare-combos-you-love",
//   });

//   // Extract unique tags
//   const tags =
//     data?.data?.links
//       ?.map((item) => item.metadata?.tag)
//       .filter(Boolean)
//       .filter((tag, index, self) => self.indexOf(tag) === index) || [];

//   // Set first tag as default (highlight only)
//   useEffect(() => {
//     if (tags.length > 0 && !selectedTag) {
//       setSelectedTag(tags[0]);
//     }
//   }, [tags, selectedTag]);

//   // Background colors for cards
//   const bgColors = [
//     "#FDF4DD",
//     "#FFF2F2",
//     "#FBEBE0",
//     "#FFD4DA",
//     "#E2F2FF",
//     "#F4FFCE",
//     "#DDFFFB",
//   ];

//   // Build product list
//   const filteredProducts = useMemo((): Partial<IProduct>[] => {
//     if (!data?.data?.links) return [];

//     const allProducts = data.data.links.map((item) => ({
//       id: item.id ?? "",
//       handle: item.text ? item.text.toLowerCase().replace(/\s+/g, "-") : "",
//       title: item.text ?? "Untitled Product",
//       subtitle: null,
//       description: null,
//       images: [item.image ?? ""],
//       thumbnail: item.image ?? "",
//       breadCrumbs: [],
//       variants: [
//         {
//           id: item.id ?? "",
//           productId: item.id ?? "",
//           title: item.text ?? "",
//           currentPrice: Number(item.metadata?.currentPrice ?? 0),
//           originalPrice: Number(item.metadata?.originalPrice ?? 0),
//           availableForSale: true,
//           stock: 10,
//           inventoryQuantity: 10,
//         },
//       ],
//       averageRating: Number(item.metadata?.averageRating ?? 0),
//       reviewsCount: 0,

//       // Properly shaped empty brand object
//       brand: {
//         id: "",
//         title: "",
//         description: null,
//         handle: "",
//         image: null,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//         deletedAt: null,
//         metadata: null,
//         createdById: null,
//         createdBy: null,
//         productCount: 0,
//       },

//       createdAt: "",
//       updatedAt: "",
//       slug: item.text ? item.text.toLowerCase().replace(/\s+/g, "-") : "",
//     }));

//     // If no tag selected → show all products
//     if (!selectedTag) return allProducts;

//     // ✅ If a tag is selected → show matching ones first, then the rest
//     const matching = allProducts.filter(
//       (item) =>
//         data?.data?.links?.find((link) => link.id === item.id)?.metadata?.tag ===
//         selectedTag
//     );
//     const nonMatching = allProducts.filter(
//       (item) => !matching.some((m) => m.id === item.id)
//     );

//     return [...matching, ...nonMatching];
//   }, [data, selectedTag]);

//   // Scroll to start when tag changes
//   useEffect(() => {
//     if (swiper) swiper.slideTo(0);
//   }, [selectedTag, swiper]);

//   return (
//     <div className="container pb-4 mt-20">
//       <div className="rounded-lg">
//         <div className="mt-10">
//           <div className="flex justify-between items-center">
//             <SectionHeading title="New & Trending Picks" />
//           </div>
//         </div>

//         {/* Tags */}
//         <div className="mt-4 flex flex-nowrap gap-2 overflow-x-auto">
//           {tags.length > 0 ? (
//             tags.map((tag: string, index: number) => (
//               <BadgeCustom
//                 key={index}
//                 label={tag}
//                 isActive={selectedTag === tag}
//                 onClick={() => setSelectedTag(tag)}
//               />
//             ))
//           ) : (
//             <p className="text-gray-500 text-sm">No tags available</p>
//           )}
//         </div>
//       </div>

//       {/* Product Cards */}
//       <CustomSwiper
//         swiperSlideProps={{ className: "w-[340px] my-2" }}
//         swiperOptions={{
//           controller: { control: swiper },
//           spaceBetween: 20,
//           onSwiper: (swiper) => setSwiper(swiper as DSwiper),
//         }}
//       >
//         {isLoading
//           ? Array.from({ length: 10 }).map((_, index) => (
//               <ProductHorizontalCardLoader key={index} />
//             ))
//           : filteredProducts.map((product, index) => (
//               <ProductHorizontalCard
//                 key={product.id}
//                 product={product as IProduct}
//                 bgColor={bgColors[index % bgColors.length]}
//               />
//             ))}
//       </CustomSwiper>
//     </div>
//   );
// };

// export default ShopByDiscountSection;

// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { default as DSwiper } from "swiper";
// import CustomSwiper from "@/modules/common/components/custom-swiper";
// import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card";
// import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader";
// import SectionHeading from "@/modules/landing/components/section-heading";
// import BadgeCustom from "@/modules/landing/components/badge-custom";
// import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
// import { buttonColors } from "@/components/data/bg-color";

// interface ShopByDiscountSectionProps {}

// const NewAndTrendingPicks: React.FC<ShopByDiscountSectionProps> = () => {
//   const slug = "web-whats-new-new-&-trending-picks";
//   const { data, isLoading } = useDynamicProductListing(slug);
//   const [swiper, setSwiper] = useState<DSwiper | null>(null);
//   const [selectedTag, setSelectedTag] = useState<string | null>(null);

//   const products = data?.data?.data?.products || [];
//   const listingTitle = data?.data?.data?.listing?.title || "Shop By Discount";

//   const tags =
//     products
//       ?.map((item: any) => item?.metadata?.tag)
//       ?.filter(Boolean)
//       ?.filter((tag: string, index: number, self: string[]) => self.indexOf(tag) === index) || [];

//   useEffect(() => {
//     if (tags.length > 0 && !selectedTag) {
//       setSelectedTag(tags[0]);
//     }
//   }, [tags, selectedTag]);

//   const filteredProducts = useMemo(() => {
//     if (!selectedTag) return products;
//     return products.filter((item: any) => item?.metadata?.tag === selectedTag);
//   }, [products, selectedTag]);

//   useEffect(() => {
//     if (swiper) swiper.slideTo(0);
//   }, [selectedTag, swiper]);

//   return (
//     <div className="container my-10">
//       <div className="rounded-lg">
//         {/* Section Heading */}
//         <div className="flex justify-between items-center mb-4">
//           <SectionHeading title={listingTitle} />
//         </div>

//         {/* Tag Badges */}
//         <div className="flex flex-nowrap gap-2 overflow-x-auto pb-2 mb-2">
//           {tags.length > 0 ? (
//             tags.map((tag: string, index: number) => (
//               <BadgeCustom
//                 key={index}
//                 label={tag}
//                 isActive={selectedTag === tag}
//                 onClick={() => setSelectedTag(tag)}
//               />
//             ))
//           ) : (
//             <p className="text-gray-500 text-sm">No tags available</p>
//           )}
//         </div>

//         {/* Swiper Section */}
//         <div className="flex flex-col md:flex-row h-auto mt-2">
//           <div className="flex-1 w-full bg-white">
//             <CustomSwiper
//               className="bg-white"
//               swiperSlideProps={{
//                 className: "w-[320px] py-1 px-1 !mr-3", // reduced vertical padding
//               }}
//               id="shop-by-discount"
//               swiperOptions={{
//                 controller: { control: swiper },
//                 onSwiper: (swiper) => setSwiper(swiper),
//                 spaceBetween: 14, // slightly tighter spacing
//               }}
//             >
//               {isLoading
//                 ? Array.from({ length: 8 }).map((_, index) => (
//                     <ProductHorizontalCardLoader key={index} />
//                   ))
//                 : filteredProducts.map((product: any, index: number) => {
//                     const bgColor = buttonColors[index % buttonColors.length];
//                     return (
//                       <ProductHorizontalCard
//                         key={product.id || index}
//                         product={product}
//                         bgColor={bgColor}
//                       />
//                     );
//                   })}
//             </CustomSwiper>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NewAndTrendingPicks;

"use client";

import { useEffect, useState } from "react";
import { default as DSwiper } from "swiper";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card";
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader";
import SectionHeading from "@/modules/landing/components/section-heading";
import BadgeCustom from "@/modules/landing/components/badge-custom";
import { buttonColors } from "@/components/data/bg-color";
import { useDynamicProductGroups } from "@/modules/search/queries/use-dynamic-product-group";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";

const NewAndTrendingPicks: React.FC = () => {
  const groupSlug = "web-whats-new-and-trending-picks";

  /* 1️⃣ GET TABS */
  const { data: listings = [], isLoading: groupLoading } =
    useDynamicProductGroups(groupSlug);

  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  /* 2️⃣ DEFAULT TAB */
  useEffect(() => {
    if (!selectedSlug && listings.length) {
      setSelectedSlug(listings[0].slug);
    }
  }, [listings, selectedSlug]);

  /* 3️⃣ GET PRODUCTS FOR SELECTED TAB */
  const { data: productRes, isLoading: productsLoading } =
    useDynamicProductListing(selectedSlug ?? "");
const products =
  selectedSlug && productRes?.data?.data?.products
    ? productRes.data.data.products
    : [];


  useEffect(() => {
    if (swiper) swiper.slideTo(0);
  }, [selectedSlug, swiper]);

  return (
    <div className="container my-10">
      <div className="rounded-lg">

        <div className="flex justify-between items-center mb-4">
          <SectionHeading title="New & Trending Picks" />
        </div>

        {/* TABS */}
        <div className="flex flex-nowrap gap-2 overflow-x-auto pb-2 mb-2">
          {listings.map((listing) => (
            <BadgeCustom
              key={listing.slug}
              label={listing.title}
              isActive={selectedSlug === listing.slug}
              onClick={() => setSelectedSlug(listing.slug)}
            />
          ))}
        </div>

        {/* PRODUCTS */}
        <CustomSwiper
          className="bg-white"
          swiperSlideProps={{ className: "w-[320px] py-1 px-1 !mr-3" }}
          id="new-trending-picks"
          swiperOptions={{ onSwiper: setSwiper, spaceBetween: 14 }}
        >
          {!selectedSlug || productsLoading

            ? Array.from({ length: 8 }).map((_, i) => (
                <ProductHorizontalCardLoader key={i} />
              ))
            : products.map((product: any, index: number) => (
                <ProductHorizontalCard
                  key={product.id ?? index}
                  product={product}
                  bgColor={buttonColors[index % buttonColors.length]}
                />
              ))}
        </CustomSwiper>
      </div>
    </div>
  );
};

export default NewAndTrendingPicks;
