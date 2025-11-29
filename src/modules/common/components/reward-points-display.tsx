"use client";

import { cn } from "@/libs/cn";
import { useCart } from "@/modules/cart/providers/CartProvider";
import useSetting from "@/modules/store-settings/queries/use-settings";
import { useMemo, type FC } from "react";

interface RewardPointsDisplayProps {
  amount: number;
  isLoggedIn: boolean;
  className?: string;
  checkMinCartTotal?: boolean;
  showAdditionalForReward?: boolean;
}

const RewardPointsDisplay: FC<RewardPointsDisplayProps> = ({
  amount,
  isLoggedIn,
  className,
  checkMinCartTotal = false,
  showAdditionalForReward = false,
}) => {
  const { data: moduleEnabled, isLoading: isModuleLoading } = useSetting({
    key: "rewarding_module_enable_redeeming",
  });

  const { cart } = useCart();

  const { data: rewardPercentage, isLoading: isPercentageLoading } = useSetting(
    {
      key: "reward_product_purchase_reward_amount",
    }
  );

  const { data: minCartTotalSetting, isLoading: isMinCartTotalLoading } =
    useSetting({
      key: "rewarding_module_min_cart_total",
    });

  const isLoading =
    isModuleLoading ||
    isPercentageLoading ||
    (checkMinCartTotal && isMinCartTotalLoading);

  const rewardPoints = useMemo(() => {
    if (!amount || !rewardPercentage?.data?.data?.value)
      return Math.ceil((amount / 100) * 10);
    const percent = Number(rewardPercentage.data.data.value) || 10;
    return Math.ceil((amount / 100) * percent);
  }, [amount, rewardPercentage]);

  const isModuleActive = moduleEnabled?.data?.data?.value === "true";

  const minCartTotal = useMemo(() => {
    const value = minCartTotalSetting?.data?.data?.value;
    return checkMinCartTotal && value ? Number(value) || 0 : 0;
  }, [checkMinCartTotal, minCartTotalSetting]);

  const meetsMinCartTotal = useMemo(() => {
    if (!checkMinCartTotal) return true;
    return minCartTotal === 0 || amount >= minCartTotal;
  }, [checkMinCartTotal, minCartTotal, amount]);

  if (isLoading) {
    return (
      <div className={cn("animate-pulse", className)}>
        <div className="h-4 w-32 bg-gray-200 rounded"></div>
      </div>
    );
  }

  if (!isModuleActive || rewardPoints <= 0 || !meetsMinCartTotal) {
    if (isModuleActive && minCartTotal > 0 && showAdditionalForReward) {
      return (
        <p className={cn("text-sm text-gray-700", className)}>
          Add more items worth ₹
          {Math.max(minCartTotal - (cart?.subtotal || 0), 0)} to redeem reward
          points.
        </p>
      );
    } else {
      return null;
    }
  }

  return (
    <div className={cn("text-sm text-gray-800", className)}>
      {isLoggedIn ? (
        <div>
          You&apos;re earning{" "}
          <span className="text-primary font-medium">
            {rewardPoints} reward points
          </span>{" "}
          with this order.
          <br />
          <span className="text-gray-500">
            They’ll be added to your account after purchase.
          </span>
        </div>
      ) : (
        <div className="flex justify-between gap-1">
          <div className="flex items-center">
            <span>Login to Earn &nbsp;</span>
            <span className="text-primary font-medium">
              {rewardPoints} rewards points&nbsp;
            </span>
            <span> with this order.</span>
          </div>
          <div className="text-[20px] cursor-pointer">&gt;</div>
        </div>
      )}
    </div>
  );
};

export default RewardPointsDisplay;
