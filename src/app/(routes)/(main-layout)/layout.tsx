"use client";
import type { FC } from "react";

import LowerNavbar from "@/components/layouts/navbar/lower-navbar";
import Navbar from "@/components/layouts/navbar/navbar";
import TopHeader from "@/components/layouts/navbar/top-header";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation"; //this for vendor-signup

// Lazy load below-the-fold components
const FeaturesSection = dynamic(
  () => import("@/modules/landing/sections/features-section"),
  { ssr: false, loading: () => null },
);

const SubscriptionSection = dynamic(
  () => import("@/modules/old-landing/sections/subscription-section"),
  { ssr: false, loading: () => null },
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
  const pathname = usePathname();
  const hideLayout =
    pathname === "/vendor-signup" || pathname.startsWith("/vendor-signup/");

  return (
    <>
      {!hideLayout && (
        <>
          <TopHeader />
          <Navbar />
          <LowerNavbar />
        </>
      )}

      <div className={!hideLayout ? "mt-[6px]" : ""}>{children}</div>

      {!hideLayout && (
        <>
          <FeaturesSection />
          <SubscriptionSection />
          <Footer />
          <PopupModal />
        </>
      )}
    </>
  );
};

export default MainLayout;
