"use client";
import { FaGift } from "react-icons/fa";
import Image from "next/image";
import { motion } from "motion/react";
import { useCart } from "../providers/CartProvider";
import { useCartProgress } from "../queries/use-cart-progress";
import useSetting from "@/modules/store-settings/queries/use-settings";

const GiftProgressBar = () => {
  const { cart } = useCart();
  const { data: progressData, isLoading } = useCartProgress(cart?.id);
  const { data: showGiftProgressSetting, isLoading: isLoadingSetting } =
    useSetting({
      key: "show_gift_progress_bar",
    });

  const isEnabled = showGiftProgressSetting?.data?.data?.value === "true";

  // Debug logging
  console.log("GiftProgressBar Debug:", {
    cartId: cart?.id,
    isEnabled,
    isLoading,
    isLoadingSetting,
    hasProgressData: !!progressData,
    hasGiftProgress: !!progressData?.giftProgress,
    allTiersLength: progressData?.giftProgress?.allTiers?.length,
    progressData: progressData?.giftProgress,
  });

  // Don't render if settings are still loading
  if (isLoadingSetting) {
    return null;
  }

  // Don't render if disabled
  if (!isEnabled) {
    console.log("Gift progress bar is disabled in settings");
    return null;
  }

  // Don't render if no gift progress data
  if (!progressData?.giftProgress?.allTiers?.length) {
    console.log("No gift tiers available");
    return null;
  }

  const { giftProgress } = progressData;
  const { allTiers } = giftProgress;

  // Use local cart subtotal for instant updates without refetching
  const currentCartValue = cart?.subtotal ?? 0;

  // Calculate progress percentage for the bar
  const getProgressPercentage = () => {
    if (allTiers.length === 0) return 0;

    const lastTier = allTiers[allTiers.length - 1];
    if (currentCartValue >= lastTier.threshold) return 100;

    // Find current position between tiers
    for (let i = 0; i < allTiers.length; i++) {
      const tier = allTiers[i];
      if (currentCartValue < tier.threshold) {
        if (i === 0) {
          return (
            (currentCartValue / tier.threshold) * (100 / allTiers.length) * 0.5
          );
        }
        const prevTier = allTiers[i - 1];
        const segmentStart = (i / allTiers.length) * 100;
        const segmentProgress =
          ((currentCartValue - prevTier.threshold) /
            (tier.threshold - prevTier.threshold)) *
          (100 / allTiers.length);
        return segmentStart + segmentProgress * 0.5;
      }
    }
    return 100;
  };

  // Check if a tier is achieved based on local cart value
  const isTierAchieved = (threshold: number) => {
    return currentCartValue >= threshold;
  };

  // Calculate fill percentage for each tier icon
  const getTierFillPercentage = (tier: (typeof allTiers)[0], index: number) => {
    if (isTierAchieved(tier.threshold)) return 100;

    const prevTierValue = index > 0 ? allTiers[index - 1].threshold : 0;

    if (currentCartValue <= prevTierValue) return 0;
    if (currentCartValue >= tier.threshold) return 100;

    const progress =
      (currentCartValue - prevTierValue) / (tier.threshold - prevTierValue);
    return Math.min(100, Math.max(0, progress * 100));
  };

  return (
    <div className="border border-borderPrimary rounded-lg p-4 bg-white w-full mx-auto">
      <div className="flex items-center justify-between w-[90%] m-auto relative">
        {/* Background progress bar */}
        <div
          className="absolute top-5 left-0 right-0 h-1 bg-gray-200 z-0"
          aria-hidden="true"
        />
        <motion.div
          className="absolute top-5 left-0 h-1 z-0"
          style={{ backgroundColor: "#E69DAF" }}
          initial={{ width: 0 }}
          animate={{ width: `${getProgressPercentage()}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          role="progressbar"
          aria-label="Gift progress"
        />

        {allTiers.map((tier, index) => (
          <TierMarker
            key={tier.threshold}
            tier={tier}
            isLast={index === allTiers.length - 1}
            fillPercentage={getTierFillPercentage(tier, index)}
            isAchieved={isTierAchieved(tier.threshold)}
          />
        ))}
      </div>
    </div>
  );
};

interface TierMarkerProps {
  tier: {
    threshold: number;
    products: Array<{
      id: string;
      title: string;
      thumbnail: string;
    }>;
    achieved: boolean;
  };
  isLast: boolean;
  fillPercentage: number;
  isAchieved: boolean;
}

const TierMarker = ({
  tier,
  isLast,
  fillPercentage,
  isAchieved,
}: TierMarkerProps) => {
  const { threshold, products } = tier;

  // Format price for display
  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString("en-IN")}`;
  };

  // Get description text
  const getDescription = () => {
    if (products.length === 0) return "25% Discount";
    if (products.length === 1) return "1 Free gift";
    return `${products.length} Free gift`;
  };

  return (
    <div className="relative flex-1 flex flex-col items-center text-center z-10">
      <div className="relative">
        {/* Gift icon with animated fill */}
        <div
          className="w-10 h-10 flex items-center justify-center rounded-full text-lg relative overflow-hidden"
          style={{
            backgroundColor: "white",
            boxShadow: "0px 1px 17px 3px rgba(218, 112, 138, 0.3)",
          }}
        >
          {/* Animated fill background */}
          <motion.div
            className="absolute bottom-0 left-0 right-0"
            style={{ backgroundColor: "#DA708A" }}
            initial={{ height: 0 }}
            animate={{ height: `${fillPercentage}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          {/* Gift icon */}
          <motion.div
            className="relative z-10"
            animate={{ color: fillPercentage >= 50 ? "#ffffff" : "#DA708A" }}
            transition={{ duration: 0.3 }}
          >
            <FaGift />
          </motion.div>
        </div>
        {/* Checkmark for achieved tiers */}
        {isAchieved && (
          <motion.div
            className="absolute -top-1 -right-1 rounded-full"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Image
              src="/images/svg/ok.svg"
              alt="achieved"
              width={16}
              height={16}
            />
          </motion.div>
        )}
      </div>
      <p className="mt-2 text-sm font-medium text-gray-800">
        Shop for {formatPrice(threshold)}
      </p>
      <p className="text-xs text-gray-400">{getDescription()}</p>
    </div>
  );
};

export default GiftProgressBar;
