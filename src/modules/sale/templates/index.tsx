import { FC } from "react";
import dynamic from "next/dynamic";
import CarouselDynamic from "../sections/carousel-dynamic";
import SaleOnBrands from "../sections/sale-on-brands";

// Static sections (memoized and SSR for performance)
const SaleBanner = dynamic(() => import("../sections/banner"), { ssr: true });
const SaleBannerSection = dynamic(() => import("../sections/sale-banner"), {
  ssr: true,
});
const ShopByCategory = dynamic(() => import("../sections/shop-by-category"), {
  ssr: true,
});

// Below-the-fold or heavier sections (lazy load for performance)
const OffersSection = dynamic(() => import("../sections/top-picks"), {
  ssr: false,
  loading: () => null,
});
const ShopByDiscountSection = dynamic(
  () => import("../sections/shop-by-discount"),
  { ssr: false, loading: () => null }
);
const LimitedTimeDealsSection = dynamic(
  () => import("../sections/limited-time-deals"),
  { ssr: false, loading: () => null }
);
const LimitedTimeDeals2Section = dynamic(
  () => import("../sections/horizontal-limited-time-deals"),
  { ssr: false, loading: () => null }
);

interface SaleTemplateProps {}

const SaleTemplate: FC<SaleTemplateProps> = () => {
  return (
    <div className="">
      {/* <SaleBanner /> */}
      <CarouselDynamic />
      <SaleOnBrands />
      <OffersSection /> 
      <ShopByDiscountSection />
      {/* <SaleBannerSection /> */}
      <LimitedTimeDealsSection />
      <ShopByCategory />
      <LimitedTimeDeals2Section />
    </div>
  );
};

export default SaleTemplate;
