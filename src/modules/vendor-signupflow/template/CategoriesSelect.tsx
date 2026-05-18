"use client";

import { useState, useEffect } from "react"; // Added for hydration safety
import Image from "next/image"; // Added for the logo
import { useRouter } from "next/navigation";

import { Button } from "../components/ui/Button";
import { Checkbox } from "../components/ui/Checkbox";
import { BEAUTY_CATEGORIES } from "../constants/beauty-categories";
import { useOnboardingFlow } from "../hooks/useOnboardingFlow";

import { OnboardingLayout } from "../components/OnboardingLayout";

export function CategoriesSelect() {
  const router = useRouter();
  const { categories, toggleCategory } = useOnboardingFlow();

  // Hydration fix: ensures the client-side UI matches the server-side UI initially
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative w-full h-full">
      {/* 
          Responsive Logo Logic:
          - Only renders after mount to prevent hydration errors.
          - Larger size on desktop (md:w-[140px]).
      */}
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
        imageSrc="/vendor-signup/category-image.jpg"
        imageAlt="Beauty products arranged for category selection."
        imagePriority
        imageClassName="object-contain md:object-cover"
      >
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="font-[family-name:var(--font-display)] text-[25px] font-semibold leading-tight tracking-[-0.03em] text-[#120c0a]">
              What categories are you interested in?
            </h1>
            <p className="max-w-[34rem] text-[14px] leading-6 text-[#4b3f38]">
              Choose the types of beauty products you want to sell. You can
              select more than one.
            </p>
          </div>

          <div className="space-y-4">
            {BEAUTY_CATEGORIES.map((category) => (
              <Checkbox
                key={category.id}
                id={category.id}
                label={category.label}
                checked={categories.includes(category.id)}
                onChange={() => toggleCategory(category.id)}
              />
            ))}
          </div>

          <div className="flex items-center justify-end gap-3">
            <Button
              href="/vendor-signup/what-brings-you"
              variant="secondary"
              className="h-[36px] min-w-[72px] px-4 py-0 text-[15px] leading-[18px]"
            >
              Back
            </Button>
            <Button
              className="h-[36px] w-[72px] px-0 py-0 text-[15px] leading-[18px]"
              onClick={() => {
                if (categories.length > 0) {
                  router.push("/vendor-signup/start-your-shop");
                }
              }}
              disabled={categories.length === 0}
            >
              Next
            </Button>
          </div>
        </div>
      </OnboardingLayout>
    </div>
  );
}
