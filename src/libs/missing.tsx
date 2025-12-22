"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader } from "@mantine/core";

import Feedback from "@/components/layouts/footer/feedback";
import Footer from "@/components/layouts/footer/footer";
import LowerNavbar from "@/components/layouts/navbar/lower-navbar";
import Navbar from "@/components/layouts/navbar/navbar";
import TopHeader from "@/components/layouts/navbar/top-header";
import SubscriptionSection from "@/modules/old-landing/sections/subscription-section";
import Link from "next/link";
import { kyApi } from "@/api/ky-api";
import FeaturesSection from "@/modules/landing/sections/features-section";

// const ignoredPaths = [
//   "/favicon.ico",
//   "/robots.txt",
//   "/sitemap.xml",
//   "/manifest.json",
//   "/apple-touch-icon.png",
//   "/_next",
//   "/.well-known",
//   "/api",
// ]

// function shouldIgnore(pathname: string) {
//   return ignoredPaths.some((prefix) => pathname.startsWith(prefix))
// }

export default function Missing() {
  const router = useRouter();
  const [checkingRedirect, setCheckingRedirect] = useState(true);
  useEffect(() => {
    const checkRedirection = async () => {
      const currentPath = window.location.pathname;

      try {
        const res = await kyApi.redirection.getByPath(currentPath);

        // Check if we have a valid redirection response
        if (!res?.data) {
          setCheckingRedirect(false);
          return;
        }

        const { redirectTo, statusCode } = res.data;

        // Only redirect if we have a valid target URL
        if (redirectTo && redirectTo !== currentPath) {
          // Normalize the target URL
          const normalizedTarget =
            redirectTo.startsWith("/") || redirectTo.startsWith("http")
              ? redirectTo
              : `/${redirectTo}`;

          // Check if it's an external URL
          const isExternal = normalizedTarget.startsWith("http");

          if (isExternal) {
            // For external URLs, use window.location
            // Respect the HTTP status code for permanent vs temporary redirects
            if (statusCode === 301 || statusCode === 308) {
              // Permanent redirect
              window.location.replace(normalizedTarget);
            } else {
              // Temporary redirect (302, 303, 307) or default
              window.location.href = normalizedTarget;
            }
          } else {
            // For internal URLs, use Next.js router
            router.replace(normalizedTarget);
          }
          return;
        }
      } catch (error) {
        console.error("Redirection check failed:", error);
      } finally {
        setCheckingRedirect(false);
      }
    };

    checkRedirection();
  }, [router]);

  if (checkingRedirect) {
    return (
      <div className="flex items-center justify-center h-screen w-screen">
        <Loader />
      </div>
    );
  }

  return (
    <>
      {checkingRedirect && (
        <div className="flex items-center justify-center h-screen w-screen">
          <Loader />
        </div>
      )}
      {!checkingRedirect && (
        <>
          <TopHeader />
          <Navbar />
          <LowerNavbar />
          <div className="flex flex-col items-center justify-center min-h-[50vh] py-16 text-center">
            <h1 className="text-2xl font-semibold text-gray-700 mb-4">
              This page is not available right now.
            </h1>
            <Link
              href="/"
              className="bg-primary text-white px-6 py-2 rounded-md text-sm hover:bg-secondary"
            >
              Go to Homepage
            </Link>
          </div>
          <FeaturesSection />
          <SubscriptionSection />
          <Feedback />
          <Footer />
          {/* <FooterNavbar /> */}
        </>
      )}
    </>
  );
}
