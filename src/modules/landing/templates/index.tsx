import { WordpressPost } from "@/modules/types/posts";
import dynamic from "next/dynamic";
import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient";

// Eager load above-the-fold server-safe components
import Carousel from "../components/carousel";
import ShopByCategorySection from "../sections/shop-by-category";
import OffersSection from "../sections/offers";

// Dynamic imports for client components or heavy sections
const CarouselWrapper = dynamic(
  () => import("../components/carousel-wrapper"),
  { ssr: false }, // optional, only if it has client-only code
);

const CouponSlider = dynamic(() => import("../sections/coupon-slider"), {
  ssr: false,
});
const LoginSection = dynamic(() => import("../sections/login"), {
  ssr: false,
});
const ShopByConcernSection = dynamic(
  () => import("../sections/shop-by-concern"),
  { ssr: false },
);
const OfferSlider = dynamic(() => import("../sections/offer-slider"), {
  ssr: false,
});
// const ShopByIngredientsSection = dynamic(
//   () => import("../sections/shop-ingredients"),
//   {
//     ssr: false,
//   },
// );
const BestSellerProductsSection = dynamic(
  () => import("../sections/best-seller-products"),
  { ssr: false },
);
const IngredientSection = dynamic(
  () => import("../sections/ingredient-section"),
  {
    ssr: false,
  },
);
const KoreasMostPopular = dynamic(
  () => import("../sections/koreas-most-popular"),
  { ssr: false }, // MustHaveSection uses "use client" + hooks/images
);
const BrandsSection = dynamic(() => import("../sections/brands-section"), {
  ssr: false,
});
const Offer2Slider = dynamic(() => import("../sections/offer-2-slider"), {
  ssr: false,
});
const BestReviewedProduct = dynamic(
  () => import("../sections/best-reviewed-product"),
  { ssr: false },
);
const ConsultSection = dynamic(() => import("../sections/consult-section"), {
  ssr: false,
});
const BlogsSection = dynamic(() => import("../sections/blogs-section"), {
  ssr: false,
});

export default async function ModernLandingTemplate({
  posts,
}: {
  posts: WordpressPost[];
}) {
  const landingSliderClient = new LandingSliderClient();
  const { data: sliders = [] } = await landingSliderClient.all();

  return (
    <div>
      {/* Eagerly rendered server-safe sections */}
      <CarouselWrapper sliders={sliders || []} /> {/* Carousel */}
      {/* Crazy Prize Picks */}
      <ShopByCategorySection />
      {/* Offers - Deals of the week */}
      <OffersSection />
      {/* Coupon Slider */}
      <CouponSlider />
      <LoginSection />
      <ShopByConcernSection />
      <OfferSlider />
      <BestSellerProductsSection />
      <IngredientSection />
      <KoreasMostPopular />
      <BrandsSection />
      <Offer2Slider />
      <BestReviewedProduct />
      <ConsultSection />
      <BlogsSection posts={posts} />
    </div>
  );
}
