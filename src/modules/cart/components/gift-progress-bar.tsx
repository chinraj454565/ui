"use client";
import { FaGift } from "react-icons/fa";
import Image from "next/image";
import { useCart } from "../providers/CartProvider";
import { useGiftProgress, GiftMilestone } from "../queries/use-gift-progress";
import useSetting from "@/modules/store-settings/queries/use-settings";

const GiftProgressBar = () => {
  const { cart } = useCart();
  const { data: giftProgress, isLoading } = useGiftProgress(cart?.id);
  const { data: showGiftProgressSetting } = useSetting({
    key: "show_gift_progress_bar",
  });

  const isEnabled = showGiftProgressSetting?.data?.data?.value === "true";

  // Don't render if disabled, loading, or no milestones
  if (!isEnabled || isLoading || !giftProgress?.milestones?.length) {
    return null;
  }

  const { milestones, currentCartValue } = giftProgress;

  // Calculate progress percentage for the bar
  const getProgressPercentage = () => {
    if (milestones.length === 0) return 0;

    const lastMilestone = milestones[milestones.length - 1];
    if (currentCartValue >= lastMilestone.minCartValue) return 100;

    // Find current position between milestones
    for (let i = 0; i < milestones.length; i++) {
      const milestone = milestones[i];
      if (currentCartValue < milestone.minCartValue) {
        if (i === 0) {
          return (currentCartValue / milestone.minCartValue) * (100 / milestones.length) * 0.5;
        }
        const prevMilestone = milestones[i - 1];
        const segmentStart = (i / milestones.length) * 100;
        const segmentProgress =
          ((currentCartValue - prevMilestone.minCartValue) /
            (milestone.minCartValue - prevMilestone.minCartValue)) *
          (100 / milestones.length);
        return segmentStart + segmentProgress * 0.5;
      }
    }
    return 100;
  };

  return (
    <div className="border border-borderPrimary rounded-lg p-4 bg-white w-full mx-auto">
      <div className="flex items-center justify-between w-[90%] m-auto relative">
        {/* Background progress bar */}
        <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 z-0" />
        <div
          className="absolute top-5 left-0 h-1 z-0 transition-all duration-300"
          style={{
            backgroundColor: "#E69DAF",
            width: `${getProgressPercentage()}%`,
          }}
        />

        {milestones.map((milestone, index) => (
          <MilestoneMarker
            key={milestone.id}
            milestone={milestone}
            isLast={index === milestones.length - 1}
          />
        ))}
      </div>
    </div>
  );
};

interface MilestoneMarkerProps {
  milestone: GiftMilestone;
  isLast: boolean;
}

const MilestoneMarker = ({ milestone, isLast }: MilestoneMarkerProps) => {
  const { isAchieved, minCartValue, name, giftProducts } = milestone;

  // Format price for display
  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString("en-IN")}`;
  };

  // Get description text
  const getDescription = () => {
    if (giftProducts.length === 0) return name;
    if (giftProducts.length === 1) return "1 Free gift";
    return `${giftProducts.length} Free gifts`;
  };

  return (
    <div className="relative flex-1 flex flex-col items-center text-center z-10">
      <div className="relative">
        <div
          className={`w-10 h-10 flex items-center justify-center rounded-full text-lg ${
            isAchieved
              ? "text-white shadow-md"
              : "bg-white border text-[#DA708A]"
          }`}
          style={{
            backgroundColor: isAchieved ? "#DA708A" : undefined,
            boxShadow: !isAchieved
              ? "0px 1px 17px 3px rgba(218, 112, 138, 0.3)"
              : undefined,
          }}
        >
          <FaGift />
        </div>
        {isAchieved && (
          <div className="absolute -top-1 -right-1 rounded-full">
            <Image
              src="/images/svg/ok.svg"
              alt="achieved"
              width={16}
              height={16}
            />
          </div>
        )}
      </div>
      <p className="mt-2 text-sm font-medium text-gray-800">
        Shop for {formatPrice(minCartValue)}
      </p>
      <p className="text-xs text-gray-400">{getDescription()}</p>
    </div>
  );
};

export default GiftProgressBar;

