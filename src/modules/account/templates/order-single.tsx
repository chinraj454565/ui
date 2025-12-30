"use client";
import { cn } from "@/libs/cn";
import { formatPrice } from "@/libs/util";
import { getPaymentMethod } from "@/modules/core/lib/payment";
import useOrder from "@/modules/order-success/queries/use-order";
import useSetting from "@/modules/store-settings/queries/use-settings";
import { OrderStatus, PaymentStatus, ReturnOrderStatus } from "@/modules/types/order";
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

  const rewardPoint = useMemo(() => {
    if (!data?.data?.data?.subTotal || !isRewardModuleEnabled) return 0;
    return Math.floor((data?.data?.data?.subTotal / 100) * rewardPercent);
  }, [data?.data?.data?.subTotal, rewardPercent, isRewardModuleEnabled]);

  const order = data?.data?.data;
  const activeReturn = order?.returnOrders?.[0];
  const hasActiveReturn = !!activeReturn;

  const isReturnEligible = useMemo(() => {
    if (!order || !returnSettings?.enabled) return false;

    // Only allow returns for delivered orders
    if (order.status !== OrderStatus.DELIVERED) {
      return false;
    }

    const referenceDate =
      returnSettings.allowReturnDaysFrom === "delivery_date"
        ? order.deliveredAt
        : order.paidAt || order.createdAt;

    if (!referenceDate) return false;

    const daysSinceReference = dayjs().diff(dayjs(referenceDate), "day");
    return daysSinceReference <= returnSettings.allowReturnDays;
  }, [order, returnSettings]);

  const getReturnStatusColor = (status: ReturnOrderStatus) => {
    switch (status) {
      case ReturnOrderStatus.REQUESTED:
        return "yellow";
      case ReturnOrderStatus.APPROVED:
        return "blue";
      case ReturnOrderStatus.INITIATED:
        return "cyan";
      case ReturnOrderStatus.COMPLETED:
        return "green";
      case ReturnOrderStatus.REJECTED:
        return "red";
      case ReturnOrderStatus.CANCELLED:
        return "gray";
      default:
        return "gray";
    }
  };

  const getReturnStatusLabel = (status: ReturnOrderStatus) => {
    switch (status) {
      case ReturnOrderStatus.REQUESTED:
        return "Return Requested";
      case ReturnOrderStatus.APPROVED:
        return "Return Approved";
      case ReturnOrderStatus.REJECTED:
        return "Return Rejected";
      case ReturnOrderStatus.INITIATED:
        return "Return In Progress";
      case ReturnOrderStatus.COMPLETED:
        return "Return Completed";
      case ReturnOrderStatus.CANCELLED:
        return "Return Cancelled";
      default:
        return status;
    }
  };

  if (isLoading) {
    return (
      <>
        <Skeleton className="w-full h-[56px] my-5" />
        <OrderCardLoading />
      </>
    );
  }
  if (order) {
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
                {dayjs(order.paidAt || order.createdAt).format("DD MMMM YYYY")}
              </p>
              <Divider className="hidden md:block" orientation="vertical" />
              <p className="text-sm text-gray-600">
                Order # {order.displayId}
              </p>
              <Divider className="hidden md:block" orientation="vertical" />
              <Badge
                variant="light"
                color={
                  order.status === OrderStatus.COMPLETED ||
                  order.status === OrderStatus.DELIVERED
                    ? "green"
                    : order.status === OrderStatus.CANCELLED
                    ? "red"
                    : order.status === OrderStatus.PROCESSING
                    ? "blue"
                    : order.status === OrderStatus.PENDING_PAYMENT
                    ? "yellow"
                    : "gray"
                }
              >
                {order.status === OrderStatus.COMPLETED
                  ? "Your order is being shipped"
                  : order.status.replace("_", " ")}
              </Badge>
              {hasActiveReturn && activeReturn && (
                <Badge variant="light" color={getReturnStatusColor(activeReturn.status)}>
                  {getReturnStatusLabel(activeReturn.status)}
                </Badge>
              )}
            </div>
          </div>
          {!hasActiveReturn && isReturnEligible && (
            <Button
              component={Link}
              href={`/account/orders/${order.id}/return`}
              variant="outline"
              color="orange"
            >
              Return Order
            </Button>
          )}
          {hasActiveReturn && activeReturn && (
            <Button
              component={Link}
              href={`/account/orders/${order.id}/return`}
              variant="outline"
              color="blue"
            >
              View Return Request
            </Button>
          )}
        </div>

        {isRewardModuleEnabled &&
          (order.status === OrderStatus.COMPLETED ||
            order.status === OrderStatus.DELIVERED ||
            order.status === OrderStatus.PROCESSING) && (
            <Card
              withBorder
              mb="md"
              className={
                order.status === OrderStatus.COMPLETED ||
                order.status === OrderStatus.DELIVERED
                  ? "bg-green-50 border-green-200"
                  : "bg-blue-50 border-blue-200"
              }
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-full ${
                    order.status === OrderStatus.COMPLETED ||
                    order.status === OrderStatus.DELIVERED
                      ? "bg-green-100"
                      : "bg-blue-100"
                  } flex items-center justify-center`}
                >
                  <svg
                    className={`w-6 h-6 ${
                      order.status === OrderStatus.COMPLETED ||
                      order.status === OrderStatus.DELIVERED
                        ? "text-green-600"
                        : "text-blue-600"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={
                        order.status === OrderStatus.COMPLETED ||
                        order.status === OrderStatus.DELIVERED
                          ? "M5 13l4 4L19 7"
                          : "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      }
                    />
                  </svg>
                </div>
                <div>
                  <h3
                    className={`font-medium ${
                      order.status === OrderStatus.COMPLETED ||
                      order.status === OrderStatus.DELIVERED
                        ? "text-green-800"
                        : "text-blue-800"
                    }`}
                  >
                    {order.status === OrderStatus.COMPLETED ||
                    order.status === OrderStatus.DELIVERED
                      ? "Reward Points Credited"
                      : "Reward Points Coming Soon"}
                  </h3>
                  <p
                    className={`text-sm ${
                      order.status === OrderStatus.COMPLETED ||
                      order.status === OrderStatus.DELIVERED
                        ? "text-green-600"
                        : "text-blue-600"
                    }`}
                  >
                    {order.status === OrderStatus.COMPLETED ||
                    order.status === OrderStatus.DELIVERED
                      ? `${
                          order?.rewardTransactions?.[0]?.points
                        } reward points (₹${Math.floor(
                          order?.rewardTransactions?.[0]?.points / 10
                        )}) have been credited to your account.`
                      : `You'll be credited ${rewardPoint} reward points (₹${Math.floor(
                          rewardPoint / 10
                        )}) to your account, after the order is completed.`}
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
                <p>{order.shippingAddress?.firstName}</p>
                <p>{order.shippingAddress?.street}</p>
                <p>
                  {order.shippingAddress?.city},{" "}
                  {order.shippingAddress?.state}{" "}
                  {order.shippingAddress?.zipCode}
                </p>
                <p>{order.shippingAddress?.countryCode}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Payment Methods</h3>
                <p>{getPaymentMethod(order.payments?.method)}</p>
                {order.status === OrderStatus.CANCELLED && (
                  <Badge
                    variant="light"
                    color={
                      order.payments?.method === "cashOnDelivery"
                        ? "yellow"
                        : order.payments?.status === PaymentStatus.PAID
                        ? "green"
                        : order.payments?.status === PaymentStatus.PENDING
                        ? "yellow"
                        : order.payments?.status === PaymentStatus.FAILED
                        ? "red"
                        : order.payments?.status === PaymentStatus.REFUNDED
                        ? "blue"
                        : "gray"
                    }
                  >
                    {order.payments?.method === "cashOnDelivery"
                      ? "COD"
                      : order.payments?.status === PaymentStatus.PAID
                      ? "Paid"
                      : order.payments?.status === PaymentStatus.PENDING
                      ? "Payment Pending"
                      : order.payments?.status === PaymentStatus.FAILED
                      ? "Payment Failed"
                      : order.payments?.status === PaymentStatus.REFUNDED
                      ? "Refunded"
                      : "Unknown Status"}
                  </Badge>
                )}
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
                      {formatPrice(order?.subTotal || 0)}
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
                        -
                        {formatPrice(
                          order.discountTotal -
                            (order?.metadata?.rewardPointValue || 0)
                        )}
                      </TableTd>
                    </TableTr>
                  ) : (
                    ""
                  )}
                  {order?.metadata?.appliedRewardPoints &&
                  order.metadata.appliedRewardPoints > 0 ? (
                    <TableTr>
                      <TableTd>
                        Reward Points ({order.metadata.appliedRewardPoints})
                      </TableTd>
                      <TableTd className="text-right text-red-500">
                        -
                        {order.metadata.rewardPointValue
                          ? formatPrice(order.metadata.rewardPointValue)
                          : ""}
                      </TableTd>
                    </TableTr>
                  ) : (
                    ""
                  )}
                  {/* <TableTr>
                    <TableTd>Tax</TableTd>
                    <TableTd className='text-right'>
                      {formatPrice(order?.taxTotal || 0)}
                    </TableTd>
                  </TableTr> */}
                  <TableTr>
                    <TableTd className="font-bold">Order Total</TableTd>
                    <TableTd className="text-right font-bold">
                      {order?.total ? formatPrice(order.total) : formatPrice(0)}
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
  }

  return notFound();
};

export default OrderSingleTemplate;
