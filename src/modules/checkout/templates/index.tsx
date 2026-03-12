"use client";
import { api } from "@/api";
import { IApiError } from "@/api/types/index";
import { getInitialReferral } from "@/libs/referral-parser";
import DiscountForm from "@/modules/cart/forms/discount-form";
import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import RewardPointsDisplay from "@/modules/common/components/reward-points-display";
import { Card, Loader } from "@mantine/core";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { FC, useEffect, useState } from "react";
import { toast } from "react-toastify";
import CartSummary from "../components/cart-summary";
import Delivery from "../sections/delivery";
import PaymentMethod from "../sections/payment-method";
import ShippingDetail from "../sections/shipping-detail";
import { useCheckoutStore } from "../store/use-checkout-store";
import { useSession } from "@/modules/auth/queries/use-session";
import DiscountFormCheckout from "@/modules/cart/forms/discount-form-checkout";
import { PlaceOrder } from "../sections/place-order";
import DeliveryMobile from "../sections/delivery-mobile";
import { usePixel } from "@/modules/pixel/hooks/use-pixel";
import { useUmami } from "@/modules/common/hooks/use-umami";

const CheckoutTemplate: FC = () => {
  const { cart, isLoading } = useCartManager();
  const { customer } = useSession();
  const router = useRouter();

  const { trackInitiateCheckout } = usePixel();
  const { trackInitiateCheckout: trackInitiateCheckoutGTM } = usePixel();
  const { trackStartedCheckout, trackPlacedOrder } = useUmami();

  // useEffect(() => {
  //   if (!cart || !customer) {
  //     router.push("/cart");
  //   }
  // }, [cart, customer, router]);
  const queryClient = useQueryClient();
  const [redirecting, setRedirecting] = useState(false);
  const {
    currentStep,
    setCurrentStep,
    isAddressValid,
    isPaymentValid,
    selectedAddress,
    selectedPaymentMethod,
    orderNote,
  } = useCheckoutStore();

    /* 🔹 UMAMI: STARTED CHECKOUT (ADDED, NON-INTRUSIVE) */
    useEffect(() => {
      if (!cart || !cart.lineItems?.length) return;
  
      trackStartedCheckout(
        cart.lineItems.map((item: any) => ({
          ProductName: item.title,
        })),
        cart.total ?? 0
      );
    }, [cart, trackStartedCheckout]);

  const completeCartMutation = useMutation({
    mutationFn: (cartId: string) =>
      api.cart.completeCart(cartId, {
        orderNote,
        referral: getInitialReferral() || document.referrer || undefined,
        userAgent: navigator.userAgent || undefined,
        source: "website",
      }),
    onSuccess: (response) => {
      toast.success("Order placed successfully");
/* 🔹 UMAMI: PLACED ORDER (ADDED) */
      const orderData = response?.data?.data;
      if (orderData?.id) {
        trackPlacedOrder(orderData.id, orderData.total ?? 0);
      }
      trackInitiateCheckout({
        value: cart?.total,
        currency: "INR",
        content_ids: cart?.lineItems?.map(
          (item) => `variant_${item.variantId}`,
        ),
        content_names: cart?.lineItems?.map((item: any) => item.title),
        num_items: cart?.lineItems?.length,
        brands: cart?.lineItems?.map((item: any) => item.brand),
        product_category: cart?.lineItems?.map((item: any) => item.category), // e.g., toner, essence
        pconcern_category: cart?.lineItems?.flatMap(
          (item: any) => item.concerns || [],
        ), // e.g., acne, pigmentation
        ptype_category: cart?.lineItems?.flatMap(
          (item: any) => item.skinTypes || [],
        ), // e.g., oily, combination, sensitive
        coupon_code: cart?.cartDiscounts?.[0]?.discount?.code || null,
        has_discount: (cart?.discountTotal ?? 0) > 0,
        discount_amt: cart?.discountTotal,
        free_gift: !!cart?.lineItems?.find((item: any) => item.unitPrice === 0),
      });

      trackInitiateCheckoutGTM({
        transaction_id: response?.data?.data?.id,
        value: response?.data?.data?.total,
        currency: "INR",
        items: response?.data?.data?.lineItems?.map((item: any) => ({
          item_id: item.product?.id ?? "",
          item_name: item.product?.title ?? "",
          quantity: item.quantity,
          price: item.unitPrice,
        })),
      });

      // Handle payment URL redirection for non-zero total orders
      if (response?.data?.data?.paymentUrl) {
        setRedirecting(true);
        router.push(response?.data?.data?.paymentUrl);
        setTimeout(() => {
          setRedirecting(false);
        }, 5000);
        return;
      }

      // Handle zero total orders - redirect to order success page
      const responseData = response?.data?.data as any;
      if (responseData?.orderId && responseData?.isZeroTotal) {
        setRedirecting(true);
        router.push(`/order/success/${responseData.orderId}`);
        setTimeout(() => {
          setRedirecting(false);
        }, 3000);
        return;
      }

      // Invalidate queries for UI updates
      queryClient.invalidateQueries({
        queryKey: ["cart"],
        type: "all",
        refetchType: "all",
      });
      queryClient.invalidateQueries({
        queryKey: ["orders"],
        type: "all",
        refetchType: "all",
      });
      queryClient.invalidateQueries({
        queryKey: ["rewardTransactions"],
        type: "all",
        refetchType: "all",
      });
    },
    onError: (error) => {
      console.error("Error completing cart:", error);
      const e = error as IApiError;
      queryClient.invalidateQueries({
        queryKey: ["cart"],
        type: "all",
        refetchType: "all",
      });
      const errorMessage = e?.response?.data?.message;
      toast.error(errorMessage || "Failed to place order. Please try again.");
    },
  });

  const handlePlaceOrder = () => {
    if (cart?.id) {
      completeCartMutation.mutate(cart.id);
    }
  };

  const handleNextStep = () => {
    if (currentStep === "shipping" && isAddressValid && selectedAddress) {
      setCurrentStep("payment");
    } else if (
      currentStep === "payment" &&
      isPaymentValid &&
      // Check cart's payment method directly (source of truth)
      (cart?.paymentMethod || (cart?.total ?? 0) === 0)
    ) {
      setCurrentStep("review");
    } else if (currentStep === "review") {
      handlePlaceOrder();
    }
  };

  useEffect(() => {
    const isCompletingOrder = localStorage.getItem("completingOrder");

    if (isCompletingOrder) {
      localStorage.removeItem("completingOrder");
      return;
    }
  }, [cart, router]);

  if (!cart || !cart.id || isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="text-center">
          <Loader color="" size="lg" className="mx-auto mb-4" />
          <h2 className="text-xl font-medium text-gray-700">
            Loading your cart...
          </h2>
          <p className="text-gray-500 mt-2">
            Please wait while we prepare your checkout.
          </p>
        </div>
      </div>
    );
  }

  if (redirecting) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-medium text-gray-700">
            Redirecting to payment page
          </h2>
          <p className="text-gray-500 mt-2">
            Please wait while we process your request...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto lg:px-4">
      {cart && (
        <div className="flex lg:flex-row flex-col lg:px-6">
          <div className="flex-1 p-6 space-y-6">
            <h1 className="text-3xl font-serif">Checkout</h1>
            <ShippingDetail cart={cart} />
            {/* Hide payment section in review step when cart total is 0 */}
            {!(currentStep === "review" && (cart?.total ?? 0) === 0) && (
              <PaymentMethod />
            )}
            <div className="hidden lg:block">
              <Delivery cart={cart} onPlaceOrder={handlePlaceOrder} />
            </div>
          </div>

          <div className="lg:w-[295px]  mb-0 w-full p-6 px-6 pt-0 lg:pt-6">
            <div className="sticky top-4 space-y-4">
              <Card withBorder>
                <CartSummary cart={cart} onPlaceOrder={handleNextStep} />
              </Card>

              <Card withBorder className="pr-0">
                <p className="text-sm">Have a promo code?</p>
                <DiscountFormCheckout />
              </Card>

              <div className="text-center">
                <RewardPointsDisplay
                  amount={cart?.subtotal ?? 0}
                  isLoggedIn
                  className="text-xs  text-center mt-4 text-[rgb(0,199,82)]"
                  checkMinCartTotal={true}
                  showAdditionalForReward={true}
                />
              </div>

              <div className="bg-yellow-50 border border-yellow-100 rounded px-4 py-3 text-[13px] text-yellow-900">
                <span className="font-semibold block mb-1">Please Note</span>
                <span>
                  Please note that our Sale Events might restrict the use of
                  reward points. This is because while offering you some of our
                  deepest discounts yet! However, this can vary depending on the
                  terms and conditions of each specific sale or promotion.
                </span>
              </div>
              <div className="block lg:hidden">
                <DeliveryMobile cart={cart} />
                <PlaceOrder cart={cart} onPlaceOrder={handleNextStep} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutTemplate;
