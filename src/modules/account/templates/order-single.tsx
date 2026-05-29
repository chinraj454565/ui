"use client";
import { cn } from "@/libs/cn";
import { formatPrice } from "@/libs/util";
import { getPaymentMethod } from "@/modules/core/lib/payment";
import useOrder from "@/modules/order-success/queries/use-order";
import useSetting from "@/modules/store-settings/queries/use-settings";
import {
  Anchor,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Divider,
  Skeleton,
  Table,
  TableTbody,
  TableTd,
  TableTr,
} from "@mantine/core";
import dayjs from "dayjs";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useMemo, type FC } from "react";
import OrderCard from "../components/order-card";
import OrderCardLoading from "../components/order-card-loading";
import { useReturnSettings } from "../queries/use-return-settings";

interface OrderSingleTemplateProps {
  id: string;
}

const items = [
  {
    title: "Your Account",
    href: "/account/info",
  },
  {
    title: "Orders",
    href: "/account/orders",
  },
  {
    title: "Order Details",
  },
];

const OrderSingleTemplate: FC<OrderSingleTemplateProps> = ({ id }) => {
  const { data, isLoading } = useOrder(id);

  const { data: showRewardPoint } = useSetting({
    key: "reward_product_purchase_reward_amount",
  });

  const { data: moduleEnabled } = useSetting({
    key: "rewarding_module_enable",
  });

  const { data: returnSettings } = useReturnSettings();

  const rewardPercent = Number(showRewardPoint?.data?.data?.value) || 0;
  const isRewardModuleEnabled = moduleEnabled?.data?.data?.value === "true";

  const order = data?.data?.data;

  const rewardPoint = useMemo(() => {
    if (!order?.subtotal || !isRewardModuleEnabled) return 0;
    return Math.floor((order.subtotal / 100) * rewardPercent);
  }, [order?.subtotal, rewardPercent, isRewardModuleEnabled]);

  // Delivery is per-vendor on the new contract. The parent is "delivered"
  // only when every sub-order is, and we surface the latest delivery date.
  const vendorBreakdowns = order?.vendorBreakdowns ?? [];
  const allDelivered =
    vendorBreakdowns.length > 0 &&
    vendorBreakdowns.every((v) => v.fulfillmentStatus === "delivered");
  const latestDeliveredAt = allDelivered
    ? vendorBreakdowns
        .map((v) => v.deliveredAt)
        .filter((d): d is string => !!d)
        .sort()
        .at(-1) ?? null
    : null;

  // Per-vendor return eligibility now lives on a dedicated endpoint; here
  // we only gate the CTA on the global toggle + all sub-orders delivered.
  const isReturnEligible = useMemo(() => {
    if (!order || !returnSettings?.enabled) return false;
    return allDelivered;
  }, [order, returnSettings?.enabled, allDelivered]);

  if (isLoading) {
    return (
      <>
        <Skeleton className="w-full h-[56px] my-5" />
        <OrderCardLoading />
      </>
    );
  }

  if (!order) {
    return notFound();
  }

  const isPaid = order.paymentStatus === "paid";
  const isCancelled = order.status === "cancelled";

  const statusColor = allDelivered
    ? "green"
    : order.status === "confirmed"
      ? "blue"
      : order.status === "cancelled"
        ? "red"
        : order.status === "pending_payment"
          ? "yellow"
          : "gray";

  const statusLabel = allDelivered
    ? "Delivered"
    : order.status === "confirmed"
      ? "Your order is being shipped"
      : order.status === "cancelled"
        ? "Cancelled"
        : order.status === "pending_payment"
          ? "Pending payment"
          : String(order.status).split("_").join(" ");

  return (
    <div>
      <Breadcrumbs className="my-5">
        {items.map((item) => (
          <Anchor
            className={cn({
              "text-gray-500": !item.href,
            })}
            key={item.title}
            href={item.href}
          >
            {item.title}
          </Anchor>
        ))}
      </Breadcrumbs>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
        <div>
          <h1 className="text-2xl font-bold mb-2">Order Details</h1>
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <p className="text-sm text-gray-600">
              Ordered on{" "}
              {dayjs(order.paidAt || order.placedAt).format("DD MMMM YYYY")}
            </p>
            <Divider className="hidden md:block" orientation="vertical" />
            <p className="text-sm text-gray-600">Order # {order.orderNumber}</p>
            <Divider className="hidden md:block" orientation="vertical" />
            <Badge variant="light" color={statusColor}>
              {statusLabel}
            </Badge>
            {allDelivered && latestDeliveredAt && (
              <p className="text-xs text-gray-500">
                on {dayjs(latestDeliveredAt).format("DD MMM YYYY")}
              </p>
            )}
          </div>
        </div>
        {isReturnEligible && (
          <Button
            component={Link}
            href={`/account/orders/${order.id}/return`}
            variant="outline"
            color="orange"
          >
            Return Order
          </Button>
        )}
      </div>

      {isRewardModuleEnabled && !isCancelled && rewardPoint > 0 && (
        <Card withBorder mb="md" className="bg-blue-50 border-blue-200">
          <div className="flex items-center gap-3">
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
                {Math.floor(rewardPoint / 10)}) to your account, after the order
                is completed.
              </p>
            </div>
          </div>
        </Card>
      )}

      <Card withBorder mb="md">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_350px]">
          <div className="flex flex-col md:flex-row w-full gap-2">
            <div className="lg:w-[200px]">
              <h3 className="font-semibold mb-2">Shipping Address</h3>
              <p>
                {order.shippingAddress?.firstName}{" "}
                {order.shippingAddress?.lastName}
              </p>
              <p>{order.shippingAddress?.fullAddress}</p>
              <p>
                {order.shippingAddress?.city}, {order.shippingAddress?.state}{" "}
                {order.shippingAddress?.pincode}
              </p>
              <p>{order.shippingAddress?.country}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Payment Methods</h3>
              <p>
                {getPaymentMethod(order.paymentMethod) || order.paymentProvider}
              </p>
              <Badge
                className="mt-1"
                variant="light"
                color={
                  order.paymentMethod === "cod"
                    ? "yellow"
                    : isPaid
                      ? "green"
                      : order.paymentStatus === "pending"
                        ? "yellow"
                        : order.paymentStatus === "failed"
                          ? "red"
                          : order.paymentStatus === "refunded"
                            ? "blue"
                            : "gray"
                }
              >
                {order.paymentMethod === "cod"
                  ? "COD"
                  : isPaid
                    ? "Paid"
                    : order.paymentStatus === "pending"
                      ? "Payment Pending"
                      : order.paymentStatus === "failed"
                        ? "Payment Failed"
                        : order.paymentStatus === "refunded"
                          ? "Refunded"
                          : "Unknown Status"}
              </Badge>
            </div>
          </div>
          <Card
            p={0}
            classNames={{
              root: "p-0",
            }}
          >
            <p className="text-lg font-medium mb-4">Order Summary</p>
            <Table>
              <TableTbody>
                <TableTr>
                  <TableTd>Items Subtotal</TableTd>
                  <TableTd className="text-right">
                    {formatPrice(order?.subtotal || 0)}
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
                ) : (
                  ""
                )}
                {order?.taxTotal && order.taxTotal > 0 ? (
                  <TableTr>
                    <TableTd>Tax</TableTd>
                    <TableTd className="text-right">
                      {formatPrice(order.taxTotal)}
                    </TableTd>
                  </TableTr>
                ) : (
                  ""
                )}
                <TableTr>
                  <TableTd className="font-bold">Order Total</TableTd>
                  <TableTd className="text-right font-bold">
                    {order?.grandTotal
                      ? formatPrice(order.grandTotal)
                      : formatPrice(0)}
                  </TableTd>
                </TableTr>
              </TableTbody>
            </Table>
          </Card>
        </div>
      </Card>
      <OrderCard single order={order} key={order.id} />
    </div>
  );
};

export default OrderSingleTemplate;
