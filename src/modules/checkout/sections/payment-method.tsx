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

type PaymentMethodType = ICart["paymentMethod"];

// Payment method configurations with display information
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
    description: "Pay using UPI via PhonePe",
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

  const { currentStep, setCurrentStep } = useCheckoutStore();

  // Track user selection within the session to avoid overriding user choice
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

  // Get available payment methods from API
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

    console.log("Available payment methods:", methods);
    return methods;
  }, [paymentMethodsData]);

  const primaryPaymentMethod = paymentMethodsData?.data?.primary;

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
            // Don't call setPaymentMethodSelected to avoid store updates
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
    [cart?.id, cart?.paymentMethod, updatePaymentMethodMutation]
  );

  // Simple effect to sync UI with cart state - no automatic updates
  useEffect(() => {
    if (cart?.paymentMethod && !userHasSelectedPaymentMethod.current) {
      console.log(
        "Syncing UI with existing cart payment method:",
        cart.paymentMethod
      );
      // Don't call setSelectedPaymentMethod here to avoid loop
    }
  }, [cart?.paymentMethod]);

  // Initialize payment method only once when component mounts and data is available
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (
      cart?.id &&
      !cart?.paymentMethod &&
      primaryPaymentMethod &&
      !hasInitialized.current &&
      !userHasSelectedPaymentMethod.current
    ) {
      hasInitialized.current = true;
      console.log("Initializing payment method:", primaryPaymentMethod);
      setIsUpdatingPaymentMethod(true);

      updatePaymentMethodMutation
        .mutateAsync(primaryPaymentMethod as PaymentMethodType)
        .then((response) => {
          console.log("Initial payment method set:", response);
          // Don't call setPaymentMethodSelected to avoid store updates
        })
        .catch((error) => {
          console.error("Error setting initial payment method:", error);
          hasInitialized.current = false; // Reset on error
        })
        .finally(() => {
          setIsUpdatingPaymentMethod(false);
        });
    }
  }, [
    cart?.id,
    cart?.paymentMethod,
    primaryPaymentMethod,
    updatePaymentMethodMutation,
  ]);

  // Handle step progression - allow proceeding when payment method is selected OR total is 0
  useEffect(() => {
    if (
      (cart?.paymentMethod || (cart?.total ?? 0) === 0) &&
      currentStep !== "review" &&
      currentStep !== "payment"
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

      {/* Reward Points Section */}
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
    </div>
  );
};

export default PaymentMethod;
