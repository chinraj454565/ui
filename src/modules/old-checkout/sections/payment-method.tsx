"use client";

import { useCartMutations } from "@/modules/cart/mutations/use-cart-mutations";
import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points";
import { getPaymentMethod } from "@/modules/core/lib/payment";
import { ICart } from "@/modules/types/cart";
import { Card, Divider, Radio } from "@mantine/core";
import Image from "next/image";
import { FC, useCallback, useEffect, useMemo, useRef } from "react";
import { toast } from "react-toastify";
import RewardPointForm from "../forms/reward-points/form";
import { useCheckout } from "../providers/checkout-provider";
import {
  useCheckoutStore,
  type PaymentMethod,
} from "../store/use-checkout-store";
import { usePaymentMethods } from "../../checkout/hooks/use-payment-methods";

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
  const { setPaymentMethodSelected } = useCheckout();
  const { updatePaymentMethodMutation } = useCartMutations(cart?.id);
  const { data: paymentMethodsData, isLoading: isLoadingPaymentMethods } =
    usePaymentMethods("web");

  const {
    currentStep,
    setCurrentStep,
    selectedPaymentMethod,
    setSelectedPaymentMethod,
  } = useCheckoutStore();

  // Track user selection within the session to avoid overriding user choice
  const userHasSelectedPaymentMethod = useRef(false);

  // Get available payment methods from API
  const availablePaymentMethods = useMemo(() => {
    if (!paymentMethodsData?.data) return [];

    return paymentMethodsData.data.enabled
      .map((methodId) => ({
        value: methodId as Exclude<PaymentMethod, null>,
        ...PAYMENT_METHOD_CONFIGS[methodId],
      }))
      .filter((method) => method.label && method.description);
  }, [paymentMethodsData]);

  const primaryPaymentMethod = paymentMethodsData?.data?.primary;

  const handlePaymentMethodChange = useCallback(
    (value: string) => {
      const newPaymentMethod = value as PaymentMethodType;
      setSelectedPaymentMethod(newPaymentMethod);
      userHasSelectedPaymentMethod.current = true;

      // Automatically update the cart when user selects a payment method
      if (cart?.id && newPaymentMethod) {
        updatePaymentMethodMutation
          .mutateAsync(newPaymentMethod)
          .then((response) => {
            console.log("Payment method updated:", response);
            setPaymentMethodSelected(newPaymentMethod);
          })
          .catch((error) => {
            console.error("Error updating payment method:", error);
            toast.error("Failed to update payment method");
          });
      }
    },
    [
      setSelectedPaymentMethod,
      cart?.id,
      updatePaymentMethodMutation,
      setPaymentMethodSelected,
    ]
  );

  // Auto-select primary payment method on page load if user hasn't made a selection
  useEffect(() => {
    if (!cart || !primaryPaymentMethod || userHasSelectedPaymentMethod.current)
      return;

    // If cart doesn't have a payment method or has a different one than primary, auto-select primary
    if (cart.paymentMethod !== primaryPaymentMethod) {
      setSelectedPaymentMethod(primaryPaymentMethod as PaymentMethodType);

      // Update cart with primary payment method
      if (cart.id) {
        updatePaymentMethodMutation
          .mutateAsync(primaryPaymentMethod as PaymentMethodType)
          .then((response) => {
            console.log("Auto-selected primary payment method:", response);
            setPaymentMethodSelected(primaryPaymentMethod as PaymentMethodType);
          })
          .catch((error) => {
            console.error(
              "Error auto-selecting primary payment method:",
              error
            );
          });
      }
    } else {
      // Cart already has the primary method, just sync the UI
      setSelectedPaymentMethod(cart.paymentMethod);
    }
  }, [
    cart,
    primaryPaymentMethod,
    setSelectedPaymentMethod,
    updatePaymentMethodMutation,
    setPaymentMethodSelected,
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
      <div className="py-4">
        <h2 className="text-lg md:text-xl font-bold">Payment Method</h2>
        <div className="mt-4">Loading payment methods...</div>
      </div>
    );
  }

  return (
    <div className="py-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg md:text-xl font-bold">Payment Method</h2>
      </div>

      <Card className="shadow-card my-3">
        <div>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your available balance</h2>
            <p className="text-sm">
              {Math.max(0, availableBalance)} (₹
              {Math.max(0, Math.floor(availableBalance / 10))})
            </p>
          </div>
          <Divider className="my-3" />

          <RewardPointForm />

          <div>
            <h2 className="text-lg font-semibold">Payment Method</h2>
            <Divider className="my-3" />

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

            <div>
              <Radio.Group
                value={selectedPaymentMethod || undefined}
                onChange={handlePaymentMethodChange}
                className="mt-6"
              >
                <div className="space-y-5 border-b pb-5">
                  {availablePaymentMethods.map((method) => (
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
                  ))}
                </div>
              </Radio.Group>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PaymentMethod;
