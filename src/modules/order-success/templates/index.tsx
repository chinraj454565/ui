"use client";

import { getPaymentMethod } from "@/modules/core/lib/payment";
import ProductImage from "@/modules/product/components/product-image";
import useSetting from "@/modules/store-settings/queries/use-settings";
import { useSession } from "@/modules/auth/queries/use-session";
import {
  Button,
  Card,
  Divider,
  Indicator,
  Table,
  TableTbody,
  TableTd,
  TableTr,
} from "@mantine/core";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, type FC } from "react";
import { FaChevronRight } from "react-icons/fa";
import { GoCheckCircle } from "react-icons/go";
import { toast } from "react-toastify";
import useOrder from "../queries/use-order";
import { usePixel } from "@/modules/pixel/hooks/use-pixel";
import { useGTM } from "@/modules/gtm/use-gtm";
import { useIsRewardModuleEnabled } from "@/modules/checkout/hooks/use-reward-module-settings";
import {
  useRazorpayPayment,
  RazorpayPaymentError,
} from "@/modules/checkout/hooks/use-razorpay-payment";
import type { OrderLineResponse } from "@/modules/types/order";

interface OrderSuccessTemplateProps {
  id: string;
}

const OrderSuccessTemplate: FC<OrderSuccessTemplateProps> = ({ id }) => {
  const { data: orderRes, isLoading } = useOrder(id);
  const { customer } = useSession();

  const { trackPurchase } = usePixel();
  const { trackPurchase: trackGTMPurchase } = useGTM();

  const { data: showRewardPoint } = useSetting({
    key: "reward_product_purchase_reward_amount",
  });

  const { isEnabled: isRewardModuleEnabled } = useIsRewardModuleEnabled();

  const rewardPercent = Number(showRewardPoint?.data?.data?.value) || 0;

  const order = orderRes?.data?.data;

  const { payForOrder } = useRazorpayPayment();
  const [isPaying, setIsPaying] = useState(false);

  const handleRetryPayment = async () => {
    if (!order || isPaying) return;
    setIsPaying(true);
    try {
      await payForOrder({
        orderId: order.id,
        pendingClientAction: order.pendingClientAction,
      });
      toast.success("Payment successful");
    } catch (error) {
      if (error instanceof RazorpayPaymentError) {
        if (error.reason !== "dismissed") toast.error(error.message);
      } else {
        toast.error("Could not complete the payment. Please try again.");
      }
    } finally {
      setIsPaying(false);
    }
  };

  // Vendor breakdowns carry the order lines on the new contract. Flatten
  // them once so the rest of the template can keep iterating over a
  // single list.
  const lines: OrderLineResponse[] = useMemo(
    () => order?.vendorBreakdowns?.flatMap((v) => v.lines ?? []) ?? [],
    [order?.vendorBreakdowns],
  );

  const rewardPoint = useMemo(() => {
    if (!order?.subtotal || !isRewardModuleEnabled) return 0;
    return Math.floor((order.subtotal / 100) * rewardPercent);
  }, [order?.subtotal, rewardPercent, isRewardModuleEnabled]);

  useEffect(() => {
    if (!order) return;
    if (order.paymentStatus !== "paid") return;

    trackPurchase({
      orderId: order.id,
      value: order.grandTotal,
      currency: "INR",
      content_ids: lines.map((l) => `variant_${l.variantId ?? ""}`),
      content_names: lines.map((l) => l.productNameAtOrder),
      num_items: lines.length,
      // brand / category aren't denormalized on the new order shape, so
      // the analytics payload drops them rather than sending stale data.
      brands: [],
      product_categories: [],
      has_discount: (order.discountTotal ?? 0) > 0,
      discount_amt: order.discountTotal ?? 0,
      free_gift: !!lines.find((l) => l.unitPrice === 0),
      content_type: "product",
      contents: lines.map((l) => ({
        id: `variant_${l.variantId ?? ""}`,
        quantity: l.quantity,
        item_price: l.unitPrice,
      })),
    });
  }, [order, lines, trackPurchase]);

  useEffect(() => {
    if (!order) return;
    if (order.paymentStatus !== "paid") return;

    trackGTMPurchase({
      transaction_id: order.id,
      value: order.grandTotal,
      currency: "INR",
      items: lines.map((l) => ({
        item_id: l.productId ?? "",
        item_name: l.productNameAtOrder,
        quantity: l.quantity,
        price: l.unitPrice,
      })),
    });
  }, [order, lines, trackGTMPurchase]);

  const formatPrice = (amount: number) => {
    if (amount < 1) return "0";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (isLoading)
    return (
      <div className="container mx-auto min-h-[400px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-lg font-medium text-gray-600">
            Loading details...
          </p>
        </div>
      </div>
    );

  if (order?.paymentStatus === "failed") {
    return (
      <div className="container mx-auto min-h-[400px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-6 max-w-lg text-center">
          <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Payment Failed
            </h2>
            <p className="text-gray-600 mb-6">
              We were unable to process your payment. Please try again or
              contact support if the issue persists.
            </p>
            {order?.pendingClientAction ? (
              <Button
                size="lg"
                color="red"
                loading={isPaying}
                onClick={handleRetryPayment}
              >
                Try Payment Again
              </Button>
            ) : (
              <Link href="/checkout" className="inline-block">
                <Button size="lg" color="red">
                  Try Payment Again
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  const isPaid = order?.paymentStatus === "paid";
  const isFree = (order?.grandTotal ?? 0) === 0;
  const customerEmail = customer?.email;
  // Order placed but the SDK payment hasn't completed yet — offer a retry.
  const canCompletePayment =
    !isPaid && !isFree && !!order?.pendingClientAction;

  return (
    <div className="container">
      <div className="bg-secondary p-4 rounded-md">
        {canCompletePayment && (
          <div className="mb-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
              <div className="flex-1">
                <h3 className="font-medium text-yellow-800">
                  Payment pending
                </h3>
                <p className="text-sm text-yellow-700">
                  Your order is placed but the payment isn&apos;t complete yet.
                  Finish the payment to confirm it.
                </p>
              </div>
              <Button
                color="yellow"
                loading={isPaying}
                onClick={handleRetryPayment}
              >
                Complete Payment
              </Button>
            </div>
          </div>
        )}
        {(isPaid || isFree) && (
          <div className="mb-4">
            <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-md">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-medium text-green-800">
                  {isFree
                    ? "Order Completed Successfully"
                    : "Payment Successful"}
                </h3>
                <p className="text-sm text-green-600">
                  {isFree
                    ? "Your order was completed using reward points and discounts"
                    : `Your payment of ${formatPrice(
                        order?.grandTotal ?? 0,
                      )} has been successfully processed`}
                </p>
              </div>
            </div>
          </div>
        )}

        {rewardPoint > 0 && (
          <div className="mb-4">
            <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-md">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-medium text-blue-800">
                  Reward Points Coming Soon
                </h3>
                <p className="text-sm text-blue-600">
                  You&apos;ll be credited {rewardPoint} reward points (₹
                  {Math.floor(rewardPoint / 10)}) to your account, after the
                  order is completed.
                </p>
              </div>
            </div>
          </div>
        )}
        <div className="bg-white rounded-md p-4">
          <div className="grid md:grid-cols-[1fr_400px] grid-cols-1 gap-4">
            <div className="">
              <div className="flex flex-col gap-2">
                <div className="flex gap-2 items-center">
                  <GoCheckCircle className="text-3xl bg-green-600 text-white drop-shadow-xl rounded-full" />
                  <p className="text-lg font-medium text-green-600">
                    Order Placed, Thank You
                  </p>
                </div>
                <div className="space-y-1">
                  {customerEmail && (
                    <p className="text-xs font-medium">
                      Confirmation will be sent to your email: {customerEmail}
                    </p>
                  )}
                  <p className="text-xs font-medium">Order ID: {order?.id}</p>
                  <p className="text-xs font-medium">
                    Order #: {order?.orderNumber}
                  </p>
                  <p className="text-xs font-medium">
                    Order Date:{" "}
                    {order?.placedAt
                      ? new Date(order.placedAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : ""}
                  </p>
                </div>

                {/* Shipping Information */}
                <Card withBorder className="mt-4">
                  <h3 className="text-sm font-semibold mb-2">
                    Shipping Details
                  </h3>
                  <div className="text-xs space-y-1">
                    <p className="font-medium">
                      {order?.shippingAddress?.firstName}{" "}
                      {order?.shippingAddress?.lastName}
                    </p>
                    <p>{order?.shippingAddress?.fullAddress}</p>
                    <p>
                      {order?.shippingAddress?.city},{" "}
                      {order?.shippingAddress?.state}{" "}
                      {order?.shippingAddress?.pincode}
                    </p>
                    <p>{order?.shippingAddress?.phone}</p>
                  </div>
                </Card>

                {/* Payment Information */}
                <Card withBorder>
                  <h3 className="text-sm font-semibold mb-2">
                    Payment Information
                  </h3>
                  <div className="text-xs space-y-1">
                    <p>
                      Method:{" "}
                      {isFree
                        ? "Reward Points & Discounts"
                        : getPaymentMethod(order?.paymentMethod) ||
                          order?.paymentProvider}
                    </p>
                    {isFree && (
                      <p className="text-green-600">
                        No payment required - covered by reward points and
                        discounts
                      </p>
                    )}
                  </div>
                </Card>

                <Divider />

                {/* Order Items */}
                <div className="">
                  <h3 className="text-sm font-semibold mb-2">Order Items</h3>
                  {lines.map((line) => (
                    <Card withBorder key={line.id} className="w-full mb-2">
                      <div className="flex gap-4 items-center">
                        <Indicator label={line.quantity} size={16} color="gray">
                          <ProductImage
                            className="object-cover w-14 h-14"
                            thumbnail={line.imageAtOrder ?? undefined}
                            alt={line.productNameAtOrder}
                            width={50}
                            height={50}
                          />
                        </Indicator>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-medium">
                                {line.productNameAtOrder}
                              </p>
                              {line.variantNameAtOrder && (
                                <p className="text-xs text-gray-600">
                                  {line.variantNameAtOrder}
                                </p>
                              )}
                              <p className="text-xs">Qty: {line.quantity}</p>
                            </div>
                            <p className="text-sm font-medium">
                              {formatPrice(line.unitPrice * line.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Order Summary */}
                <Card withBorder>
                  <p className="text-lg font-medium mb-4">Order Summary</p>
                  <Table>
                    <TableTbody>
                      <TableTr>
                        <TableTd>Items Subtotal</TableTd>
                        <TableTd className="text-right">
                          {formatPrice(order?.subtotal ?? 0)}
                        </TableTd>
                      </TableTr>
                      <TableTr>
                        <TableTd>Shipping</TableTd>
                        <TableTd className="text-right">
                          {order?.shippingTotal
                            ? formatPrice(order.shippingTotal)
                            : "FREE"}
                        </TableTd>
                      </TableTr>
                      {order?.discountTotal && order.discountTotal > 0 ? (
                        <TableTr>
                          <TableTd>Discount</TableTd>
                          <TableTd className="text-right text-red-500">
                            -{formatPrice(order.discountTotal)}
                          </TableTd>
                        </TableTr>
                      ) : null}
                      {order?.taxTotal && order.taxTotal > 0 ? (
                        <TableTr>
                          <TableTd>Tax</TableTd>
                          <TableTd className="text-right">
                            {formatPrice(order.taxTotal)}
                          </TableTd>
                        </TableTr>
                      ) : null}
                      <TableTr>
                        <TableTd className="font-bold">Order Total</TableTd>
                        <TableTd className="text-right font-bold">
                          {formatPrice(order?.grandTotal ?? 0)}
                        </TableTd>
                      </TableTr>
                    </TableTbody>
                  </Table>
                </Card>

                <div className="mt-3">
                  <Button
                    px="0"
                    component={Link}
                    href="/"
                    size="compact-xs"
                    variant="subtle"
                    rightSection={<FaChevronRight size="10" />}
                  >
                    Continue Shopping
                  </Button>
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center md:w-[400px] h-[300px]">
              <Image
                src="/thank-you.jpg"
                className="w-full h-full object-cover"
                alt="review"
                quality={100}
                width={400}
                height={300}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessTemplate;
