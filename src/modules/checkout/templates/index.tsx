"use client";
import { IApiError } from "@/api/types/index";
import DiscountForm from "@/modules/cart/forms/discount-form";
import { useCartManager } from "@/modules/cart/queries/use-cart-manager";
import RewardPointsDisplay from "@/modules/common/components/reward-points-display";
import { Card, Loader } from "@mantine/core";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { FC, useEffect, useMemo, useState } from "react";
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
import { usePlaceOrderMutation } from "../mutations/use-place-order";
import type { PlaceOrderResult } from "../mutations/use-place-order";
import {
  useRazorpayPayment,
  isRazorpayAction,
  RazorpayPaymentError,
} from "../hooks/use-razorpay-payment";
import { usePaymentMethods } from "../hooks/use-payment-methods";
import { EnabledPaymentProvider } from "@/modules/types/order";
import { api } from "@/api";
import {
  readRestoreLines,
  saveRestoreLines,
  clearRestoreLines,
} from "@/modules/cart/utils/restore-cart-lines";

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

  const placeOrderMutation = usePlaceOrderMutation();
  const { payForOrder } = useRazorpayPayment();

  // We need providers/methods to translate the cart's flat
  // `paymentMethod` (e.g. "cod", "phonepe") into the provider+method pair
  // required by POST /store/checkout/place-order.
  const { data: paymentMethodsData } = usePaymentMethods("web");

  const resolveProviderAndMethod = useMemo(() => {
    return (
      code: string | null | undefined,
    ): { paymentProvider: string; paymentMethod: string } | null => {
      if (!code) return null;
      const providers: EnabledPaymentProvider[] =
        paymentMethodsData?.data?.providers ?? [];

      for (const p of providers) {
        const matchedMethod = (p.methods ?? []).find(
          (m) => m.code === code && m.enabled,
        );
        if (matchedMethod) {
          return { paymentProvider: p.provider, paymentMethod: matchedMethod.code };
        }
      }
      // Single-method providers may surface as their provider code.
      const providerMatch = providers.find((p) => p.provider === code);
      if (providerMatch) {
        const firstMethod = (providerMatch.methods ?? []).find((m) => m.enabled);
        return {
          paymentProvider: providerMatch.provider,
          paymentMethod: firstMethod?.code ?? providerMatch.provider,
        };
      }
      return null;
    };
  }, [paymentMethodsData?.data?.providers]);

  const handlePlaceOrder = async () => {
    if (!cart?.id) return;
    if (placeOrderMutation.isPending || redirecting) return;

    // Prefer the cart's persisted choice; fall back to the local
    // Zustand selection because the new /store/cart API doesn't store
    // a payment method (it's a place-order param now).
    const chosenMethod = cart.paymentMethod ?? selectedPaymentMethod ?? null;
    const resolved = resolveProviderAndMethod(chosenMethod);
    if (!resolved) {
      toast.error("Please select a payment method to continue.");
      return;
    }

    // Capture the selected address up-front. When the cart converts to
    // an order, the next cart instance is empty — including its address
    // — so we re-apply this id to each subsequent per-vendor cart.
    const addressId = cart.shippingAddressId ?? null;

    setRedirecting(true);

    const placedOrderIds: string[] = [];
    let firstOrderId: string | null = null;

    // For an SDK-driven provider (Razorpay) the order comes back as
    // `pending_payment` with a `pendingClientAction`. Drive the modal +
    // server-side verify for that one order before moving on — the
    // /payment-verify endpoint is per-order-id, so each per-vendor order
    // is settled individually. Throws a RazorpayPaymentError on
    // dismissal/failure, caught below.
    const settlePayment = async (result: PlaceOrderResult) => {
      if (!isRazorpayAction(result.pendingClientAction)) return;
      await payForOrder({
        orderId: result.order.id,
        pendingClientAction: result.pendingClientAction,
      });
    };

    try {
      // ---- Step 1: place the order for the cart we're already on. ----
      const first = await placeOrderMutation.mutateAsync({ body: resolved });
      firstOrderId = first.order.id;
      placedOrderIds.push(first.order.id);
      await settlePayment(first);

      if (first.order.id) {
        trackPlacedOrder(first.order.id, first.order.grandTotal ?? 0);
      }
      trackInitiateCheckoutGTM({
        transaction_id: first.order.id,
        value: first.order.grandTotal,
        currency: "INR",
        items: cart?.lineItems?.map((item: any) => ({
          item_id: item.product?.id ?? "",
          item_name: item.product?.title ?? "",
          quantity: item.quantity,
          price: item.unitPrice,
        })),
      });

      // ---- Step 2: drain the stash placed by the cart split, one
      // vendor at a time. Each iteration re-adds that vendor's lines to
      // the (now empty) cart, re-applies the address, reserves stock,
      // and places another order. ----
      let safety = 0;
      while (readRestoreLines().length > 0 && safety < 10) {
        safety += 1;
        const stash = readRestoreLines();
        clearRestoreLines();

        // Re-add the stashed lines.
        for (const line of stash) {
          await api.cart.addItem({
            variantId: line.variantId,
            quantity: line.quantity,
          });
        }

        // Re-apply the same shipping address.
        if (addressId) {
          await api.cart.setDeliveryAddress(addressId);
        }

        // If the user had 3+ purchasable vendors, the new cart still
        // spans more than one vendor — split again and stash the rest.
        const cartResp = await api.cart.mine();
        const cartData: any = cartResp?.data?.data ?? {};
        const bagsNow: any[] = cartData.bags ?? [];
        const purchasable = bagsNow.filter((b: any) =>
          (b.lines ?? []).some((l: any) => l.type !== "GIFT"),
        );
        if (purchasable.length > 1) {
          const [, ...rest] = purchasable;
          const restLines = rest.flatMap((b: any) =>
            (b.lines ?? []).map((l: any) => ({
              variantId: l.variantId,
              quantity: l.quantity,
            })),
          );
          saveRestoreLines(restLines);
          for (const bag of rest) {
            for (const line of bag.lines ?? []) {
              await api.cart.removeItem("", line.id);
            }
          }
        }

        // Reserve stock and place the order for this vendor.
        await api.cart.prepareCheckout();
        const next = await placeOrderMutation.mutateAsync({ body: resolved });
        placedOrderIds.push(next.order.id);
        await settlePayment(next);
        if (next.order.id) {
          trackPlacedOrder(next.order.id, next.order.grandTotal ?? 0);
        }
        trackInitiateCheckoutGTM({
          transaction_id: next.order.id,
          value: next.order.grandTotal,
          currency: "INR",
          items: [],
        });
      }

      // ---- Step 3: single, aggregated success surface. ----
      const count = placedOrderIds.length;
      toast.success(
        count > 1
          ? `${count} orders placed successfully`
          : "Order placed successfully",
      );

      trackInitiateCheckout({
        value: cart?.total,
        currency: "INR",
        content_ids: cart?.lineItems?.map(
          (item) => `variant_${item.variantId}`,
        ),
        content_names: cart?.lineItems?.map((item: any) => item.title),
        num_items: cart?.lineItems?.length,
        brands: [],
        product_category: [],
        pconcern_category: [],
        ptype_category: [],
        coupon_code: cart?.cartDiscounts?.[0]?.discount?.code || null,
        has_discount: (cart?.discountTotal ?? 0) > 0,
        discount_amt: cart?.discountTotal,
        free_gift: !!cart?.lineItems?.find((item: any) => item.unitPrice === 0),
      });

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

      // Land on the first order's success page. Future enhancement: a
      // dedicated "orders placed" summary page that links to each.
      if (firstOrderId) {
        router.push(`/order/success/${firstOrderId}`);
      }
      setTimeout(() => setRedirecting(false), 3000);
    } catch (error) {
      console.error("Error placing order:", error);

      queryClient.invalidateQueries({
        queryKey: ["cart"],
        type: "all",
        refetchType: "all",
      });

      // Razorpay payment was cancelled/failed/unverified. The order is
      // real but still `pending_payment`; send the user to its success
      // page, which shows the pending state and a Retry Payment button.
      if (error instanceof RazorpayPaymentError) {
        toast.info(
          error.reason === "dismissed"
            ? "Order placed — complete the payment to confirm it. You can retry from the order page."
            : error.message,
        );
        if (firstOrderId) {
          router.push(`/order/success/${firstOrderId}`);
        } else {
          setRedirecting(false);
        }
        return;
      }

      const e = error as IApiError;
      const errorMessage = e?.response?.data?.message;

      // Partial-success: at least one order made it through before the
      // failure. Surface that clearly so the user doesn't think nothing
      // happened — the placed orders are real and will not be reverted.
      if (placedOrderIds.length > 0) {
        toast.error(
          `${placedOrderIds.length} order(s) placed, but a later one failed: ${
            errorMessage || "please try again"
          }`,
        );
      } else {
        toast.error(
          errorMessage || "Failed to place order. Please try again.",
        );
      }

      if (firstOrderId) {
        router.push(`/order/success/${firstOrderId}`);
      } else {
        setRedirecting(false);
      }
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

  if (redirecting || placeOrderMutation.isPending) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-medium text-gray-700">
            {placeOrderMutation.isPending
              ? "Placing your order"
              : "Redirecting to payment page"}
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
