import dynamic from "next/dynamic";
import type { FC } from "react";

import LowerNavbar from "@/components/layouts/navbar/lower-navbar";
import Navbar from "@/components/layouts/navbar/navbar";
import TopHeader from "@/components/layouts/navbar/top-header";
import dynamic from "next/dynamic";

// Lazy load below-the-fold components
const FeaturesSection = dynamic(
  () => import("@/modules/landing/sections/features-section"),
  { ssr: false, loading: () => null }
);

const SubscriptionSection = dynamic(
  () => import("@/modules/old-landing/sections/subscription-section"),
  { ssr: false, loading: () => null }
);

const Footer = dynamic(() => import("@/components/layouts/footer/footer"), {
  ssr: false,
  loading: () => null,
});

const PopupModal = dynamic(() => import("@/components/popup/PopupModal"), {
  ssr: false,
  loading: () => null,
});

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: FC<MainLayoutProps> = ({ children }) => {
  return (
    <>
      <TopHeader />
      {/* <HeaderSocialBar /> */}
      <Navbar />
      <LowerNavbar />
      <div className="mt-[6px]">{children}</div>
      <FeaturesSection />
      <SubscriptionSection />
      <Footer />
      <PopupModal />
      {/* <FooterNavbar /> */}
    </>
  );
};

export default MainLayout;
