"use client";

import { useCartMutations } from "@/modules/cart/mutations/use-cart-mutations";
import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points";
import { ICart } from "@/modules/types/cart";
import { Accordion, Card, Loader, Radio } from "@mantine/core";
import Image from "next/image";
import { FC, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "react-toastify";
import RewardPointForm from "../forms/reward-points/form";
// import { useCheckout } from "../providers/checkout-provider"; // Removed to avoid store loops
import {
  useCheckoutStore,
  type PaymentMethod,
} from "../store/use-checkout-store";
import { usePaymentMethods } from "../hooks/use-payment-methods";
import { useIsRewardRedeemingModuleEnabled } from "../hooks/use-reward-module-settings";

type PaymentMethodType = ICart["paymentMethod"];

// Payment method configurations with display information.
//
// Keys must match the method codes returned by
// GET /store/checkout/payment-providers (flattened by
// `usePaymentMethods` from `providers[].methods[].code`, with the
// provider code used as a fallback for single-method providers).
const PAYMENT_METHOD_CONFIGS: Record<
  string,
  {
    label: React.ReactNode;
    description: string;
  }
> = {
  phonepe: {
    label: (
      <Image
        src="/payments/phonepe.jpg"
        alt="PhonePe UPI"
        width={80}
        height={20}
      />
    ),
    description: "All payment methods UPI, Cards, Net Banking & more.",
  },
  ccavenue: {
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
  razorpay: {
    label: "Razorpay",
    description: "Pay securely with UPI, Cards, Net Banking, Wallets & more.",
  },
  cod: {
    label: "Cash on Delivery",
    description: "Pay with cash when your order is delivered.",
  },
  "bank-transfer": {
    label: "Bank Transfer",
    description:
      "Pay by direct bank transfer. We'll share account details on the next screen.",
  },
};

const PaymentMethod: FC = () => {
  const { cart } = useCartManager();
  // const { setPaymentMethodSelected } = useCheckout(); // Removed to avoid store loops
  const { updatePaymentMethodMutation } = useCartMutations(cart?.id);
  const {
    data: paymentMethodsData,
    isLoading: isLoadingPaymentMethods,
    error: paymentMethodsError,
  } = usePaymentMethods("web");

  const { currentStep, setCurrentStep, setSelectedPaymentMethod } =
    useCheckoutStore();

  // Track user selection within the current page visit to avoid overriding user choice
  const userHasSelectedPaymentMethod = useRef(false);

  // Local state for selected payment method - no store dependency
  const [localSelectedPaymentMethod, setLocalSelectedPaymentMethod] =
    useState<PaymentMethodType | null>(null);

  // Loading state for payment method updates
  const [isUpdatingPaymentMethod, setIsUpdatingPaymentMethod] = useState(false);

  // Debug logging
  console.log("Payment Methods Data:", paymentMethodsData);
  console.log("Payment Methods Loading:", isLoadingPaymentMethods);
  console.log("Payment Methods Error:", paymentMethodsError);

  const primaryPaymentMethod = paymentMethodsData?.data?.primary;

  // Get available payment methods from API, sorted with primary first
  const availablePaymentMethods = useMemo(() => {
    if (!paymentMethodsData?.data) {
      console.log("No payment methods data available");
      return [];
    }

    console.log("Processing payment methods:", paymentMethodsData.data);
    const methods = paymentMethodsData.data.enabled
      .map((methodId) => ({
        value: methodId as Exclude<PaymentMethod, null>,
        ...PAYMENT_METHOD_CONFIGS[methodId],
      }))
      .filter((method) => method.label && method.description);

    // Sort methods to put primary payment method first
    if (primaryPaymentMethod) {
      methods.sort((a, b) => {
        if (a.value === primaryPaymentMethod) return -1;
        if (b.value === primaryPaymentMethod) return 1;
        return 0;
      });
    }

    console.log("Available payment methods (sorted):", methods);
    return methods;
  }, [paymentMethodsData, primaryPaymentMethod]);

  // Simple computed value - no useMemo to avoid dependency issues
  const getCurrentSelectedPaymentMethod = () => {
    // If user has manually selected something, use local state
    if (userHasSelectedPaymentMethod.current && localSelectedPaymentMethod) {
      return localSelectedPaymentMethod;
    }
    // Otherwise use cart value or primary as fallback
    return cart?.paymentMethod || primaryPaymentMethod || undefined;
  };

  const handlePaymentMethodChange = useCallback(
    (value: string) => {
      const newPaymentMethod = value as PaymentMethodType;
      userHasSelectedPaymentMethod.current = true;

      // Update local state immediately for UI responsiveness
      setLocalSelectedPaymentMethod(newPaymentMethod);
      setIsUpdatingPaymentMethod(true);

      // Update the cart when user selects a payment method
      if (cart?.id && newPaymentMethod) {
        updatePaymentMethodMutation
          .mutateAsync(newPaymentMethod)
          .then((response) => {
            console.log("Payment method updated:", response);
            // Update the Zustand store so the order button knows payment method is selected
            setSelectedPaymentMethod(newPaymentMethod as PaymentMethod);
            toast.success("Payment method updated successfully");
          })
          .catch((error) => {
            console.error("Error updating payment method:", error);
            toast.error("Failed to update payment method");
            // Revert local state on error
            setLocalSelectedPaymentMethod(cart?.paymentMethod || null);
          })
          .finally(() => {
            setIsUpdatingPaymentMethod(false);
          });
      } else {
        setIsUpdatingPaymentMethod(false);
      }
    },
    [
      cart?.id,
      cart?.paymentMethod,
      updatePaymentMethodMutation,
      setSelectedPaymentMethod,
    ]
  );

  const { isEnabled: isRewardRedeemingModuleEnabled } =
    useIsRewardRedeemingModuleEnabled();

  // Track if we've already set the primary payment method to avoid infinite loops
  const hasSetPrimaryRef = useRef(false);

  // Reset to primary payment method on component mount (when user reaches checkout page)
  // This ensures primary is always selected when user visits/revisits the page
  useEffect(() => {
    // Reset the user selection flag on mount
    userHasSelectedPaymentMethod.current = false;
    hasSetPrimaryRef.current = false;
  }, []);

  // Set primary payment method when cart and primary method are available
  useEffect(() => {
    // Skip if:
    // 1. No cart or primary payment method
    // 2. User has manually selected a payment method
    // 3. We've already set the primary payment method
    if (
      !cart?.id ||
      !primaryPaymentMethod ||
      userHasSelectedPaymentMethod.current ||
      hasSetPrimaryRef.current
    ) {
      return;
    }

    const currentPaymentMethod = cart?.paymentMethod;

    // Always set to primary if it's different from current
    if (currentPaymentMethod !== primaryPaymentMethod) {
      console.log(
        "[PaymentMethod] Setting payment method to primary:",
        primaryPaymentMethod
      );
      setIsUpdatingPaymentMethod(true);
      hasSetPrimaryRef.current = true;

      updatePaymentMethodMutation
        .mutateAsync(primaryPaymentMethod as PaymentMethodType)
        .then((response) => {
          console.log(
            "[PaymentMethod] Payment method set to primary:",
            response
          );
          // Update the Zustand store so the order button knows payment method is selected
          setSelectedPaymentMethod(primaryPaymentMethod as PaymentMethod);
          console.log(
            "[PaymentMethod] Store updated with primary payment method"
          );
        })
        .catch((error) => {
          console.error(
            "[PaymentMethod] Error setting payment method to primary:",
            error
          );
          hasSetPrimaryRef.current = false; // Reset on error so it can retry
        })
        .finally(() => {
          setIsUpdatingPaymentMethod(false);
        });
    } else {
      console.log(
        "[PaymentMethod] Payment method already set to primary:",
        primaryPaymentMethod
      );
      // Even if already set, update the store to ensure button is enabled
      setSelectedPaymentMethod(primaryPaymentMethod as PaymentMethod);
      hasSetPrimaryRef.current = true;
    }
  }, [
    cart?.id,
    cart?.paymentMethod,
    primaryPaymentMethod,
    updatePaymentMethodMutation,
    setSelectedPaymentMethod,
  ]);

  // Sync store with cart payment method whenever it changes
  useEffect(() => {
    if (cart?.paymentMethod) {
      console.log("Syncing payment method to store:", cart.paymentMethod);
      setSelectedPaymentMethod(cart.paymentMethod as PaymentMethod);
    }
  }, [cart?.paymentMethod, setSelectedPaymentMethod]);

  // Handle step progression - auto-advance to review when payment method is selected OR total is 0
  useEffect(() => {
    if (
      (cart?.paymentMethod || (cart?.total ?? 0) === 0) &&
      currentStep !== "review"
    ) {
      setCurrentStep("review");
    }
  }, [cart?.paymentMethod, cart?.total, currentStep, setCurrentStep]);

  const customerRewardPoints = useCustomerRewardPoints();

  const availableBalance =
    customerRewardPoints - (cart?.rewardPointsApplied || 0);

  if (isLoadingPaymentMethods) {
    return (
      <div className="py-0 lg:py-4 mt-0">
        <h2 className="text-lg md:text-xl font-bold">Payment</h2>
        <div className="mt-4">Loading payment methods...</div>
      </div>
    );
  }

  if (paymentMethodsError) {
    return (
      <div className="py-0 lg:py-4 mt-0">
        <h2 className="text-lg md:text-xl font-bold">Payment</h2>
        <div className="mt-4 text-red-500">
          Error loading payment methods: {paymentMethodsError.message}
        </div>
      </div>
    );
  }

  if (availablePaymentMethods.length === 0) {
    return (
      <div className="py-0 lg:py-4 mt-0">
        <h2 className="text-lg md:text-xl font-bold">Payment</h2>
        <div className="mt-4">No payment methods available</div>
      </div>
    );
  }

  return (
    <div className="py-0 lg:py-4 mt-0">
      <div className="flex justify-between items-center">
        <h2 className="text-lg md:text-xl font-bold">Payment</h2>
      </div>

      <Card className="p-0 mt-4">
        <div>
          <div>
            {(cart?.total ?? 0) === 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <p className="text-green-700 font-medium">
                    No payment required
                  </p>
                </div>
                <p className="text-green-600 text-sm mt-1">
                  Your order total is ₹0 after applying reward points and
                  discounts.
                </p>
              </div>
            )}

            <div className="relative">
              {isUpdatingPaymentMethod && (
                <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-10">
                  <Loader size="sm" />
                </div>
              )}
              <Radio.Group
                value={getCurrentSelectedPaymentMethod() || undefined}
                onChange={handlePaymentMethodChange}
                className="mt-3"
              >
                <div className="space-y-2">
                  {availablePaymentMethods.map((method) => (
                    <Card className="border" key={method.value}>
                      <Radio
                        key={method.value}
                        value={method.value}
                        label={
                          <div className="flex flex-col gap-2">
                            <p className="font-bold">{method.label}</p>
                            <p className="text-xs">{method.description}</p>
                          </div>
                        }
                        disabled={(cart?.total ?? 0) === 0}
                      />
                    </Card>
                  ))}
                </div>
              </Radio.Group>
            </div>
          </div>
        </div>
      </Card>

      {isRewardRedeemingModuleEnabled && (
        <div className="mt-4">
          <Accordion variant="contained">
            <Accordion.Item value="reward-points">
              <Accordion.Control>
                Apply Reward Points
                {availableBalance > 0 && (
                  <span className="ml-2 text-sm text-gray-600">
                    ({availableBalance} points available)
                  </span>
                )}
              </Accordion.Control>
              <Accordion.Panel>
                <RewardPointForm />
              </Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </div>
      )}
    </div>
  );
};

export default PaymentMethod;
