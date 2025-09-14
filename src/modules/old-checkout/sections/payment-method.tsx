"use client";

import { useCartMutations } from "@/modules/cart/mutations/use-cart-mutations";
import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points";
import { getPaymentMethod } from "@/modules/core/lib/payment";
import { ICart } from "@/modules/types/cart";
import { Anchor, Button, Card, Divider, Radio } from "@mantine/core";
import Image from "next/image";
import { FC, useCallback, useEffect, useMemo } from "react";
import { CiLock } from "react-icons/ci";
import { toast } from "react-toastify";
import RewardPointForm from "../forms/reward-points/form";
import { useCheckout } from "../providers/checkout-provider";
import {
  useCheckoutStore,
  type PaymentMethod,
} from "../store/use-checkout-store";

type PaymentMethodType = ICart["paymentMethod"];

const cards = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "American Express", icon: "/payments/americanExpress.svg" },
  { name: "Discover", icon: "/payments/discover.svg" },
];

// Define available payment methods (excluding null)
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
      <Image src="/payments/upi.png" alt="PhonePe UPI" width={80} height={20} />
    ),
    description: "Pay using UPI via PhonePe",
  },
  // Add other payment methods when they become available
  // {
  //   value: "cashOnDelivery",
  //   label: "Cash on Delivery",
  //   description: "Pay when your order is delivered"
  // }
];

const PaymentMethod: FC = () => {
  const { cart } = useCartManager();
  const { setPaymentMethodSelected } = useCheckout();
  const { updatePaymentMethodMutation } = useCartMutations(cart?.id);

  const {
    currentStep,
    setCurrentStep,
    editingPaymentMethod,
    setEditingPaymentMethod,
    selectedPaymentMethod,
    setSelectedPaymentMethod,
  } = useCheckoutStore();

  const handlePaymentMethodChange = useCallback(
    (value: string) => {
      setSelectedPaymentMethod(value as PaymentMethodType);
    },
    [setSelectedPaymentMethod]
  );

  const handleUsePaymentMethod = useCallback(() => {
    // If cart total is 0, no payment method is needed - proceed directly to review
    if (cart?.total === 0) {
      console.log(
        "Cart total is 0, proceeding to review without payment method"
      );
      setCurrentStep("review");
      setEditingPaymentMethod(false);
      toast.success("Proceeding to review");
      return;
    }

    // For non-zero totals, payment method is required
    if (selectedPaymentMethod && cart?.id) {
      console.log(
        "Attempting to update payment method for cart:",
        cart.id,
        "to",
        selectedPaymentMethod
      );

      // Ensure we're using the correct cart ID
      updatePaymentMethodMutation
        .mutateAsync(selectedPaymentMethod)
        .then((response) => {
          console.log("Payment method update response:", response);
          setPaymentMethodSelected(selectedPaymentMethod);
          setCurrentStep("review");
          setEditingPaymentMethod(false);
          toast.success("Payment method updated successfully");
        })
        .catch((error) => {
          console.error("Error updating payment method:", error);
          toast.error("Failed to update payment method");
        });
    } else {
      console.error(
        "Cannot update payment method: missing cart ID or payment method",
        {
          cartId: cart?.id,
          selectedPaymentMethod,
          cartTotal: cart?.total,
        }
      );
      toast.error("Cannot update payment method: cart information is missing");
    }
  }, [
    selectedPaymentMethod,
    cart?.id,
    cart?.total,
    updatePaymentMethodMutation,
    setCurrentStep,
    setEditingPaymentMethod,
    setPaymentMethodSelected,
  ]);

  // const renderCardOptions = useMemo(
  //   () => (
  //     <div className='grid grid-cols-4 gap-1 max-w-[200px]'>
  //       {cards.map((method) => (
  //         <Image
  //           src={method.icon}
  //           alt={method.name}
  //           className='w-full border rounded h-full object-contain'
  //           width={50}
  //           height={50}
  //           key={method.name}
  //         />
  //       ))}
  //     </div>
  //   ),
  //   []
  // )

  // Memoize payment methods to prevent unnecessary re-renders
  const paymentMethods = useMemo(() => AVAILABLE_PAYMENT_METHODS, []);

  // Initialize payment method selection
  useEffect(() => {
    if (!cart) return;

    // Only sync with cart's payment method if it exists AND we're not currently editing
    if (
      cart.paymentMethod &&
      selectedPaymentMethod !== cart.paymentMethod &&
      !editingPaymentMethod
    ) {
      setSelectedPaymentMethod(cart.paymentMethod);
    }
  }, [
    cart,
    selectedPaymentMethod,
    setSelectedPaymentMethod,
    editingPaymentMethod,
  ]);

  // Handle step progression - allow proceeding when payment method is selected OR total is 0
  // Only auto-advance if not currently editing payment method AND not on payment step
  useEffect(() => {
    if (
      (cart?.paymentMethod || (cart?.total ?? 0) === 0) &&
      currentStep !== "review" &&
      currentStep !== "payment" &&
      !editingPaymentMethod
    ) {
      setCurrentStep("review");
    }
  }, [
    cart?.paymentMethod,
    cart?.total,
    currentStep,
    setCurrentStep,
    editingPaymentMethod,
  ]);

  const customerRewardPoints = useCustomerRewardPoints();

  const availableBalance =
    customerRewardPoints - (cart?.rewardPointsApplied || 0);

  return (
    <div className="py-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg md:text-xl font-bold">Payment Method</h2>
        <div className="flex items-center gap-2">
          {cart?.paymentMethod && !editingPaymentMethod && (
            <p>{getPaymentMethod(cart.paymentMethod)}</p>
          )}
          {cart?.paymentMethod && (
            <Anchor
              className="text-sm"
              onClick={() => {
                setEditingPaymentMethod(!editingPaymentMethod);
                if (!editingPaymentMethod) {
                  // When starting to edit, set the current payment method and go back to payment step
                  setSelectedPaymentMethod(cart.paymentMethod);
                  setCurrentStep("payment");
                } else {
                  // When canceling, reset to cart's payment method and go back to review
                  setSelectedPaymentMethod(cart.paymentMethod);
                  setCurrentStep("review");
                }
              }}
            >
              {editingPaymentMethod ? "Cancel" : "Change"}
            </Anchor>
          )}
          <CiLock size={20} />
          <p className="text-sm">Secured</p>
        </div>
      </div>

      {!editingPaymentMethod && cart?.paymentMethod ? (
        <p className="mt-2">{getPaymentMethod(cart.paymentMethod)}</p>
      ) : (
        <>
          <Card className="shadow-card my-3">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  Your available balance
                </h2>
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
                      {paymentMethods.map((method) => (
                        <Radio
                          key={method.value}
                          value={method.value}
                          label={
                            <div className="flex flex-col gap-2">
                              <p className="font-bold">{method.label}</p>
                              {/* {method.value === "ccavenue" && renderCardOptions} */}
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

            {(selectedPaymentMethod || cart?.total === 0) && (
              <Card.Section className="pb-3 bg-secondary px-3">
                <Button
                  onClick={handleUsePaymentMethod}
                  px="xl"
                  mt="lg"
                  radius="xl"
                  color="primary"
                  disabled={(cart?.total ?? 0) > 0 && !selectedPaymentMethod}
                  loading={updatePaymentMethodMutation.isPending}
                  fullWidth
                >
                  {cart?.total === 0
                    ? "Continue to Review"
                    : paymentMethods.length === 1 && !cart?.paymentMethod
                    ? "Continue to Review"
                    : cart?.paymentMethod && editingPaymentMethod
                    ? "Update Payment Method"
                    : "Use this payment method"}
                </Button>
              </Card.Section>
            )}
          </Card>
        </>
      )}
    </div>
  );
};

export default PaymentMethod;
