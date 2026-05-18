"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "../components/ui/Button";
import { OnboardingLayout } from "../components/OnboardingLayout";

export function StartYourShopCTA() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative w-full h-full">
      {/* Responsive Logo with Hydration Guard */}
      {mounted && (
        <div className="absolute left-4 top-4 md:left-10 md:top-10 z-50">
          <Image
            src="/vendor-signup/beauty_barn_clean.png"
            alt="BeautyBarn Logo"
            width={100}
            height={34}
            className="h-auto w-[100px] object-contain md:w-[140px]"
            priority
          />
        </div>
      )}

      <OnboardingLayout
        imageSrc="/vendor-signup/shop-setup.jpg"
        imageAlt="Beauty store setup products arranged on a table."
        imagePriority
      >
        <div className="space-y-5">
          <Link
            href="/vendor-signup/categories"
            className="inline-flex w-fit text-[20px] font-medium leading-none text-[#17110f]"
          >
            ← Back
          </Link>

          <div className="space-y-4">
            <h1 className="font-[family-name:var(--font-display)] text-[20px] font-semibold leading-tight tracking-[-0.03em] text-[#120c0a]">
              Now let&apos;s bring your beauty store to life ✨
            </h1>
            <p className="max-w-[34rem] text-[14px] leading-6 text-[#4b3f38]">
              We&apos;ll guide you through creating your store and adding your
              products so you can start selling with confidence.
            </p>
          </div>

          <Button
            href="/vendor-signup/shop-setup"
            className="h-10 w-full sm:w-auto sm:min-w-[160px] px-6 py-2 text-[15px] font-medium transition-all flex items-center justify-center"
          >
            Start Your Shop
          </Button>
        </div>
      </OnboardingLayout>
    </div>
  );
}
