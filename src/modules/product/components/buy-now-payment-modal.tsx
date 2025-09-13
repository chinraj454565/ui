"use client";
import { FC, useState, useMemo, useCallback, useEffect, useRef } from "react";
import { Button, Card, Text, Divider, Radio, Loader } from "@mantine/core";
import { CiLock } from "react-icons/ci";
import Image from "next/image";
import ResponsiveModal from "@/modules/common/components/responsive-modal";
import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import { useCartMutations } from "@/modules/cart/mutations/use-cart-mutations";
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points";
import { useIsRewardModuleEnabled } from "@/modules/checkout/hooks/use-reward-module-settings";
import useSetting from "@/modules/store-settings/queries/use-settings";

import DiscountForm from "@/modules/cart/forms/discount-form";
import { toast } from "react-toastify";
import { PaymentMethod } from "@/modules/checkout/store/use-checkout-store";
import { api } from "@/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import RewardPointForm from "@/modules/checkout/forms/reward-points/form";
import { cn } from "@/libs/cn";

interface BuyNowPaymentModalProps {
  opened: boolean;
  onClose: () => void;
  onPaymentComplete: () => void;
}

const AVAILABLE_PAYMENT_METHODS: {
  value: Exclude<PaymentMethod, null>;
  label: React.ReactNode;
  description: string;
}[] = [
  {
    value: "ccavenue",
    label: (
      <Image
        src="/payments/ccavenue.png"
        alt="CCAvenue"
        width={100}
        height={20}
      />
    ),
    description: "All payment methods UPI, Cards, Net Banking & more.",
  },
  {
    value: "phonepe",
    label: (
      <Image
        src="/payments/upi.png"
        alt="PhonePe UPI"
        width={100}
        height={20}
      />
    ),
    description: "Pay using UPI via PhonePe",
  },
];

const cards = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "American Express", icon: "/payments/americanExpress.svg" },
  { name: "Discover", icon: "/payments/discover.svg" },
];

const BuyNowPaymentModalSkeleton: FC = () => {
  return (
    <div className="space-y-6">
      <Card className="shadow-card">
        <div className="animate-pulse">
          {/* Available Balance Section */}
          <div className="flex items-end justify-between mb-1">
            <div className="h-6 bg-gray-200 rounded w-48"></div>
            <div className="text-right space-y-1">
              <div className="h-5 bg-gray-200 rounded w-20"></div>
              <div className="h-4 bg-gray-200 rounded w-16"></div>
            </div>
          </div>
          <Divider className="my-3" />

          {/* Reward Points Form Skeleton */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="h-5 bg-gray-200 rounded w-32"></div>
              <div className="h-8 bg-gray-200 rounded w-24"></div>
            </div>
            <div className="flex gap-2">
              <div className="flex-1 h-10 bg-gray-200 rounded"></div>
              <div className="h-10 bg-gray-200 rounded w-20"></div>
            </div>
          </div>

          {/* Coupon Code Section Skeleton */}
          <div className="mt-6 space-y-3">
            <div className="h-5 bg-gray-200 rounded w-64"></div>
            <div className="flex gap-2">
              <div className="flex-1 h-10 bg-gray-200 rounded"></div>
              <div className="h-10 bg-gray-200 rounded w-20"></div>
            </div>
          </div>

          {/* Payment Method Section Skeleton */}
          <div className="mt-6">
            <div className="h-6 bg-gray-200 rounded w-36 mb-3"></div>
            <Divider className="my-3" />

            {/* Payment Method Options Skeleton */}
            <div className="space-y-5 pb-1">
              {[1, 2].map((i) => (
                <div key={i} className="flex gap-2">
                  <div className="w-4 h-4 bg-gray-200 rounded-full mt-1"></div>
                  <div className="flex-1">
                    <div className="h-5 bg-gray-200 rounded w-48 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-64"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary Skeleton */}
          <div className="mt-6">
            <Divider className="mb-4" />
            <div className="space-y-3">
              {/* Subtotal */}
              <div className="flex justify-between items-center">
                <div className="h-4 bg-gray-200 rounded w-16"></div>
                <div className="h-4 bg-gray-200 rounded w-20"></div>
              </div>

              {/* Discount */}
              <div className="flex justify-between items-center">
                <div className="h-4 bg-gray-200 rounded w-20"></div>
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>

              {/* Shipping */}
              <div className="flex justify-between items-center">
                <div className="h-4 bg-gray-200 rounded w-18"></div>
                <div className="h-4 bg-gray-200 rounded w-20"></div>
              </div>

              <Divider />

              {/* Total */}
              <div className="flex justify-between items-center">
                <div className="h-5 bg-gray-200 rounded w-24"></div>
                <div className="h-6 bg-gray-200 rounded w-28"></div>
              </div>
            </div>
          </div>

          {/* Continue Button Skeleton */}
          <Card.Section className="pb-3 bg-secondary px-3">
            <div className="h-12 bg-gray-200 rounded-xl mt-4"></div>
          </Card.Section>
        </div>
      </Card>
    </div>
  );
};

const BuyNowPaymentModal: FC<BuyNowPaymentModalProps> = ({
  opened,
  onClose,
  onPaymentComplete,
}) => {
  const { cart, isLoading: isCartLoading } = useCartManager();
  const { updatePaymentMethodMutation } = useCartMutations(cart?.id);
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<PaymentMethod>(null);
  const customerRewardPoints = useCustomerRewardPoints();
  const queryClient = useQueryClient();

  const [isAutoApplyPoints, setIsAutoApplyPoints] = useState(false);

  // Reward module settings
  const { isEnabled: isRewardModuleEnabled, isLoading: isRewardModuleLoading } =
    useIsRewardModuleEnabled();

  const { data: maxRedeemablePointsSetting } = useSetting({
    key: "rewarding_module_max_redeemable_points",
  });

  const { data: minCartTotalSetting } = useSetting({
    key: "rewarding_module_min_cart_total",
  });

  const maxRedeemablePoints = Number(
    maxRedeemablePointsSetting?.data?.data?.value || 0
  );
  const minCartTotal = Number(minCartTotalSetting?.data?.data?.value || 0);

  // Track if auto-apply has been attempted
  const autoApplyAttempted = useRef(false);

  const availableBalance =
    customerRewardPoints - (cart?.rewardPointsApplied || 0);

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Calculate maximum applicable points (same logic as RewardPointsForm)
  const calculateMaxApplicablePoints = () => {
    if (!cart || customerRewardPoints <= 0) return 0;

    // Check minimum cart total requirement
    if (minCartTotal > 0 && (cart.subtotal || 0) < minCartTotal) {
      return 0;
    }

    // Calculate remaining cart total after discounts but before reward points
    const remainingCartTotal = Math.max(
      0,
      (cart.subtotal || 0) -
        (cart.discountTotal || 0) +
        (cart.shippingTotal || 0)
    );

    // Convert remaining cart total to points (10 points = 1 INR)
    const maxPointsFromCartTotal = Math.floor(remainingCartTotal * 10);

    // Apply all constraints: available points, cart total, and max redeemable points
    let maxPoints = Math.min(customerRewardPoints, maxPointsFromCartTotal);

    // Apply max redeemable points constraint if set
    if (maxRedeemablePoints > 0) {
      maxPoints = Math.min(maxPoints, maxRedeemablePoints);
    }

    return maxPoints;
  };

  const maxApplicablePoints = calculateMaxApplicablePoints();

  // Auto-apply reward points mutation
  const applyRewardPointsMutation = useMutation({
    mutationFn: async (points: number) => {
      if (!cart?.id) throw new Error("Cart not found");
      return api.cart.applyRewardPoints(cart.id, points);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error: any) => {
      console.error("Failed to auto-apply reward points:", error);
      // Reset the flag if auto-apply fails so user can try manually
      autoApplyAttempted.current = false;
    },
  });

  useEffect(() => {
    setSelectedPaymentMethod("ccavenue");
  }, []);

  // Auto-apply points when conditions are met
  useEffect(() => {
    if (
      opened && // Only auto-apply when modal is opened
      !autoApplyAttempted.current &&
      isRewardModuleEnabled &&
      !isRewardModuleLoading &&
      cart?.id &&
      customerRewardPoints > 0 &&
      maxApplicablePoints > 0 &&
      !cart.rewardPointsApplied &&
      !cart.paymentMethod // Don't auto-apply if points are already applied
    ) {
      autoApplyAttempted.current = true;
      setLoadingState(true);

      // Apply the maximum possible points
      applyRewardPointsMutation.mutateAsync(maxApplicablePoints, {
        onSettled: () => {
          setLoadingState(false);
          setIsAutoApplyPoints(true);
        },
      });
    }
  }, [
    opened,
    isRewardModuleEnabled,
    isRewardModuleLoading,
    cart?.id,
    cart?.rewardPointsApplied,
    customerRewardPoints,
    maxApplicablePoints,
    applyRewardPointsMutation,
    cart?.paymentMethod,
  ]);

  const handlePaymentMethodChange = useCallback((value: string) => {
    setSelectedPaymentMethod(value as PaymentMethod);
  }, []);

  const handleUsePaymentMethod = useCallback(async () => {
    if ((cart?.total ?? 0) === 0) {
      onPaymentComplete();
    } else if (selectedPaymentMethod && cart?.id) {
      try {
        console.log(
          "Updating payment method for cart:",
          cart.id,
          "to",
          selectedPaymentMethod
        );
        await updatePaymentMethodMutation.mutateAsync(selectedPaymentMethod);
        toast.success("Payment method updated successfully");
        onPaymentComplete();
      } catch (error) {
        console.error("Error updating payment method:", error);
        toast.error("Failed to update payment method");
      }
    } else {
      toast.error("Please select a payment method");
    }
  }, [
    selectedPaymentMethod,
    cart?.id,
    cart?.total,
    updatePaymentMethodMutation,
    onPaymentComplete,
  ]);

  const canContinue = selectedPaymentMethod || (cart?.total ?? 0) === 0;

  const [loadingState, setLoadingState] = useState(false);

  // Combined loading state for skeleton
  const isLoading =
    isCartLoading || loadingState || applyRewardPointsMutation.isPending;

  return (
    <ResponsiveModal
      opened={opened}
      onClose={onClose}
      title="Pay with"
      classNames={{
        title: "text-lg font-semibold",
        header: "border-b pb-4",
        body: "p-0 h-full`",
      }}
    >
      {isLoading ? (
        <BuyNowPaymentModalSkeleton />
      ) : (
        <div className="relative">
          <Card
            className={cn("shadow-card relative md:static", {
              "mb-[50px] md:mb-0": canContinue,
            })}
          >
            <div className="flex flex-col gap-4">
              <div className="flex-1 overflow-y-auto">
                <div>
                  <div className="flex items-end justify-between mb-1">
                    <h2 className="text-lg md:text-xl font-semibold text-gray-900">
                      Your available balance
                    </h2>
                    <div className="text-right">
                      <p className="text-sm md:text-base font-medium text-gray-700">
                        {parseInt(Math.max(0, availableBalance).toString())}{" "}
                        points
                      </p>
                      <p className="text-xs md:text-sm text-gray-500">
                        ₹
                        {parseInt(
                          Math.max(
                            0,
                            Math.floor(availableBalance / 10)
                          ).toString()
                        )}
                      </p>
                    </div>
                  </div>
                  <Divider className="my-3" />

                  <RewardPointForm isAutoApplyPoints={isAutoApplyPoints} />

                  {/* Coupon Code Section */}
                  <div className="mt-6">
                    <p className="text-sm md:text-base font-semibold mb-3 text-gray-900">
                      Gift cards, Vouchers & Promotional codes
                    </p>
                    <DiscountForm />
                  </div>

                  <div className="mt-6">
                    <h2 className="text-lg font-semibold">Payment Method</h2>
                    <Divider className="my-3" />

                    <div>
                      <Radio.Group
                        value={selectedPaymentMethod || undefined}
                        onChange={handlePaymentMethodChange}
                        className="mt-6"
                      >
                        <div className="space-y-5 pb-1">
                          {AVAILABLE_PAYMENT_METHODS.map((method) => (
                            <Radio
                              key={method.value}
                              value={method.value}
                              label={
                                <div className="flex flex-col gap-2">
                                  <p className="font-bold">{method.label}</p>
                                  <p className="text-xs text-gray-500">
                                    {method.description}
                                  </p>
                                </div>
                              }
                              disabled={(cart?.total ?? 0) === 0}
                            />
                          ))}
                        </div>
                      </Radio.Group>
                    </div>

                    {cart && !isLoading && (cart?.total ?? 0) === 0 && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <p className="text-green-700 font-medium">
                            No payment required
                          </p>
                        </div>
                        <p className="text-green-600 text-sm mt-1">
                          Your order total is ₹0 after applying reward points
                          and discounts.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {cart && (
                  <div className="mt-6">
                    <Divider className="mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Text size="sm">Subtotal</Text>
                        <Text size="sm">{formatPrice(cart.subtotal || 0)}</Text>
                      </div>

                      {cart.discountTotal > 0 && (
                        <div className="flex justify-between items-center">
                          <Text size="sm" c="green.6">
                            Discount
                          </Text>
                          <Text size="sm" c="green.6">
                            -{formatPrice(cart.discountTotal)}
                          </Text>
                        </div>
                      )}

                      {cart.shippingTotal > 0 && (
                        <div className="flex justify-between items-center">
                          <Text size="sm">Shipping</Text>
                          <Text size="sm">
                            {formatPrice(cart.shippingTotal)}
                          </Text>
                        </div>
                      )}

                      <Divider />

                      <div className="flex justify-between items-center">
                        <Text fw={600}>Total Amount</Text>
                        <Text fw={600} size="lg">
                          {formatPrice(cart.total || 0)}
                        </Text>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {canContinue && (
                <div className="fixed bottom-0 left-0 right-0 py-2 px-4 bg-secondary z-10">
                  <Button
                    onClick={handleUsePaymentMethod}
                    radius="xl"
                    color="primary"
                    disabled={!canContinue}
                    loading={updatePaymentMethodMutation.isPending}
                    fullWidth
                  >
                    {cart?.total === 0
                      ? "Continue"
                      : selectedPaymentMethod
                      ? "Use this payment method"
                      : "Continue"}
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>
      )}
    </ResponsiveModal>
  );
};

export default BuyNowPaymentModal;
