"use client";

import { api } from "@/api";
import { useSession } from "@/modules/auth/queries/use-session";
import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import {
  useIsRewardModuleEnabled,
  useIsRewardRedeemingModuleEnabled,
} from "@/modules/checkout/hooks/use-reward-module-settings";
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points";
import useSetting from "@/modules/store-settings/queries/use-settings";
import {
  rewardPointFormSchema,
  type RewardPointFormData,
} from "@/modules/checkout/forms/reward-points/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@mantine/core";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { TextInput } from "react-hook-form-mantine";
import { toast } from "react-toastify";

interface RewardPointManagerProps {
  autoApply?: boolean;
  hideForm?: boolean;
  onSuccess?: (data: any) => void;
}

const RewardPointManager = ({
  autoApply = false,
  hideForm = false,
  onSuccess,
}: RewardPointManagerProps) => {
  const { cart } = useCartManager();
  const { customer } = useSession();
  const queryClient = useQueryClient();

  const customerRewardPoints = useCustomerRewardPoints();
  const { isEnabled: isRewardModuleEnabled, isLoading: isRewardModuleLoading } =
    useIsRewardRedeemingModuleEnabled();

  const { data: maxPointsSetting } = useSetting({
    key: "rewarding_module_max_redeemable_points",
  });
  const { data: minCartTotalSetting } = useSetting({
    key: "rewarding_module_min_cart_total",
  });

  const maxRedeemablePoints = Number(maxPointsSetting?.data?.data?.value || 0);
  const minCartTotal = Number(minCartTotalSetting?.data?.data?.value || 0);
  const autoApplyAttempted = useRef(false);

  const calculateMaxApplicablePoints = () => {
    if (!cart?.subtotal) return 0;
    if (minCartTotal > 0 && cart.subtotal < minCartTotal) return 0;

    const couponDiscount = cart.discountTotal - (cart.rewardPointValue || 0);
    const remainingTotal = Math.max(0, cart.subtotal - couponDiscount);
    const cartBasedPoints = Math.floor(remainingTotal * 10);

    let max = Math.min(customerRewardPoints, cartBasedPoints);
    if (maxRedeemablePoints > 0) max = Math.min(max, maxRedeemablePoints);

    return max;
  };

  const maxApplicablePoints = calculateMaxApplicablePoints();

  const {
    handleSubmit,
    reset,
    setError,
    control,
    formState: { errors },
  } = useForm<RewardPointFormData>({
    defaultValues: { rewardPoints: 0 },
    resolver: zodResolver(rewardPointFormSchema),
  });

  const applyPointsMutation = useMutation({
    mutationFn: async (points: number) => {
      if (!cart?.id) throw new Error("Cart not found");
      return api.cart.applyRewardPoints(cart.id, points);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      onSuccess?.(data);
    },
    onError: (error: any) => {
      setError("rewardPoints", {
        message:
          error.response?.data?.message || "Failed to apply reward points",
      });
    },
  });

  const removePointsMutation = useMutation({
    mutationFn: async () => {
      if (!cart?.id) throw new Error("Cart not found");
      return api.cart.removeRewardPoints(cart.id);
    },
    onSuccess: () => {
      toast.success("Reward points removed successfully");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error: any) => {
      setError("rewardPoints", {
        message:
          error.response?.data?.message || "Failed to remove reward points",
      });
    },
  });

  const onSubmit = async (data: RewardPointFormData) => {
    if (!isRewardModuleEnabled) {
      toast.error("Reward module is disabled");
      return;
    }

    if (data.rewardPoints > customerRewardPoints) {
      setError("rewardPoints", {
        message: `You have only ${customerRewardPoints} points.`,
      });
      return;
    }

    if (data.rewardPoints <= 0) {
      setError("rewardPoints", { message: "Enter a valid number of points." });
      return;
    }

    await applyPointsMutation.mutateAsync(data.rewardPoints, {
      onSuccess: (updatedCart) => {
        reset();
        const applied = updatedCart?.data?.data?.rewardPointsApplied || 0;
        const value = updatedCart?.data?.data?.rewardPointValue || 0;

        toast.success(
          `Applied ${applied} points (₹${value})${
            applied < data.rewardPoints ? " (capped by cart)" : ""
          }`
        );
      },
    });
  };

  useEffect(() => {
    if (autoApply && !autoApplyAttempted.current && maxApplicablePoints > 0) {
      autoApplyAttempted.current = true;
      applyPointsMutation.mutate(maxApplicablePoints);
    }
  }, [autoApply, maxApplicablePoints, applyPointsMutation]);

  if (!isRewardModuleEnabled) return null;
  if (isRewardModuleLoading) return <p>Loading reward system...</p>;

  const rewardPoints = cart?.rewardPointsApplied ?? 0;

  const availableBalance =
    customerRewardPoints - (cart?.rewardPointsApplied || 0);

  return (
    <div className="space-y-2 p-3 w-full md:max-w-[50%] lg:max-w-[90%]">
      <div className="flex items-center  mb-2">
        <h2 className="text-sm font-semibold whitespace-nowrap">
          Redeem coins
        </h2>
        <div className="ms-2 bg-[#F6E4E8] text-primary text-xs px-3 py-1 rounded-sm">
          Your points balance:{" "}
          {parseInt(Math.max(0, availableBalance).toString())}{" "}
        </div>
      </div>

      {!hideForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2 ">
          <TextInput
            type="number"
            min={0}
            control={control}
            name="rewardPoints"
            placeholder={`Enter points (Max: ${maxApplicablePoints})`}
            error={errors.rewardPoints?.message}
            styles={{
              input: {
                backgroundColor: "#F4F4F4",
              },
            }}
            className="flex-1 max-w-[200px]"
          />
          <Button
            type="submit"
            loading={applyPointsMutation.isPending}
            disabled={customerRewardPoints <= 0}
          >
            Apply
          </Button>
        </form>
      )}

      {maxApplicablePoints < customerRewardPoints && (
        <p className="text-xs text-gray-500 max-w-[200px]">
          Max applicable: {maxApplicablePoints} points (based on cart)
        </p>
      )}

      {rewardPoints > 0 && (
        <div className="flex items-center justify-between bg-gray-50 p-2 rounded">
          <div>
            <p className="text-sm font-medium">
              Rewards Applied: {rewardPoints}
            </p>
            <p className="text-xs text-gray-500">
              Value: ₹{cart?.rewardPointValue ?? 0}
            </p>
          </div>
          <Button
            variant="subtle"
            color="red"
            size="xs"
            onClick={() => removePointsMutation.mutateAsync()}
            loading={removePointsMutation.isPending}
          >
            Remove
          </Button>
        </div>
      )}
    </div>
  );
};

export default RewardPointManager;
