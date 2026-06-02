"use client";

import { useSession } from "@/modules/auth/queries/use-session";
import {
  OrderPendingClientAction,
  OrderResponse,
} from "@/modules/types/order";
import { useCallback } from "react";
import { useVerifyPaymentMutation } from "../mutations/use-verify-payment";
import {
  loadRazorpayScript,
  openRazorpayCheckout,
  RazorpayPayloadError,
} from "../utils/razorpay";

/** Provider code the backend uses for the Razorpay SDK flow. */
const RAZORPAY_PROVIDER = "razorpay";

/** Reason a {@link RazorpayPaymentError} was raised, for caller branching. */
export type RazorpayFailureReason =
  | "script" // hosted checkout script failed to load
  | "payload" // backend payload missing key/order id
  | "dismissed" // user closed the modal without paying
  | "failed" // Razorpay reported payment.failed
  | "verify"; // server-side verification rejected

export class RazorpayPaymentError extends Error {
  reason: RazorpayFailureReason;
  cause?: unknown;
  constructor(reason: RazorpayFailureReason, message: string, cause?: unknown) {
    super(message);
    this.name = "RazorpayPaymentError";
    this.reason = reason;
    this.cause = cause;
  }
}

export interface PayForOrderArgs {
  orderId: string;
  pendingClientAction: OrderPendingClientAction | null | undefined;
}

/** True when this pending action is one we can drive with Razorpay. */
export const isRazorpayAction = (
  action: OrderPendingClientAction | null | undefined,
): boolean => action?.provider?.toLowerCase() === RAZORPAY_PROVIDER;

/**
 * Drives the Razorpay-backed payment for a single order and resolves
 * with the verified {@link OrderResponse}.
 *
 * Flow: load the hosted checkout script → open the modal with the
 * order's `pendingClientAction.payload` → on the SDK `handler` callback,
 * POST the ids/signature to `/payment-verify` → resolve with the
 * confirmed order. Rejects with a {@link RazorpayPaymentError} whose
 * `reason` tells the caller what happened (dismissed, failed, etc.) so
 * each call site can route or stay put as appropriate.
 *
 * Shared by the checkout place-order flow and the "retry payment"
 * buttons on the order-success page and account order cards — every path
 * gets its bootstrap data from the same `pendingClientAction`.
 */
export const useRazorpayPayment = () => {
  const verifyPayment = useVerifyPaymentMutation();
  const { customer } = useSession();

  const payForOrder = useCallback(
    ({ orderId, pendingClientAction }: PayForOrderArgs): Promise<OrderResponse> => {
      return new Promise<OrderResponse>((resolve, reject) => {
        if (!isRazorpayAction(pendingClientAction) || !pendingClientAction) {
          reject(
            new RazorpayPaymentError(
              "payload",
              "This order has no Razorpay payment to complete.",
            ),
          );
          return;
        }

        const name =
          [customer?.firstName, customer?.lastName]
            .filter(Boolean)
            .join(" ")
            .trim() || undefined;

        loadRazorpayScript()
          .then((loaded) => {
            if (!loaded) {
              reject(
                new RazorpayPaymentError(
                  "script",
                  "Could not load the payment gateway. Check your connection and try again.",
                ),
              );
              return;
            }

            try {
              openRazorpayCheckout({
                payload: pendingClientAction.payload,
                prefill: {
                  name,
                  email: customer?.email,
                  contact: customer?.phone,
                },
                onSuccess: (response) => {
                  verifyPayment.mutate(
                    {
                      orderId,
                      body: {
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_signature: response.razorpay_signature,
                      },
                    },
                    {
                      onSuccess: (order) => resolve(order),
                      onError: (error) =>
                        reject(
                          new RazorpayPaymentError(
                            "verify",
                            "We received your payment but couldn't confirm it. If money was deducted it will be reconciled shortly.",
                            error,
                          ),
                        ),
                    },
                  );
                },
                onDismiss: () =>
                  reject(
                    new RazorpayPaymentError(
                      "dismissed",
                      "Payment was cancelled.",
                    ),
                  ),
                onFailure: (error) =>
                  reject(
                    new RazorpayPaymentError(
                      "failed",
                      "Your payment could not be completed. Please try again.",
                      error,
                    ),
                  ),
              });
            } catch (error) {
              const reason =
                error instanceof RazorpayPayloadError ? "payload" : "failed";
              reject(
                new RazorpayPaymentError(
                  reason,
                  error instanceof Error
                    ? error.message
                    : "Could not start the payment.",
                  error,
                ),
              );
            }
          })
          .catch((error) =>
            reject(
              new RazorpayPaymentError(
                "script",
                "Could not load the payment gateway. Please try again.",
                error,
              ),
            ),
          );
      });
    },
    [customer?.firstName, customer?.lastName, customer?.email, customer?.phone, verifyPayment],
  );

  return { payForOrder, isVerifying: verifyPayment.isPending };
};
