import {
  IOrder,
  OrderStatus,
  PaymentStatus,
  ReturnOrderStatus,
} from "@/modules/types/order";
import { Anchor, Badge, Button, Card, Popover } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import dayjs from "dayjs";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FC } from "react";
import { IoChevronDown } from "react-icons/io5";
import { toast } from "react-toastify";
import { useCancelOrderMutation } from "../mutations/use-cancel-order";
import { useMakePaymentOrderMutation } from "../mutations/use-make-payment-order";
import { useReturnSettings } from "../queries/use-return-settings";
import OrderProductCard from "./order-history-product-card";
import { IApiError } from "@/api/types";

interface OrderCardProps {
  order: IOrder;
  single?: boolean;
  showOrderActions?:
    | boolean
    | {
        track?: boolean;
        cancel?: boolean;
        return?: boolean;
        retryPayment?: boolean;
      };
  showItemActions?:
    | boolean
    | {
        support?: boolean;
        review?: boolean;
      };
  showOrderHeader?: boolean;
  showDeliveryStatus?: boolean;
  showPaymentStatus?: boolean;
}

const OrderCard: FC<OrderCardProps> = ({
  order,
  single,
  showOrderActions = true,
  showItemActions = true,
  showOrderHeader = true,
  showDeliveryStatus = true,
  showPaymentStatus = true,
}) => {
  const [opened, { open, close }] = useDisclosure(false);
  const cancelOrderMutation = useCancelOrderMutation();
  const makePaymentOrderMutation = useMakePaymentOrderMutation();
  const { data: returnSettings } = useReturnSettings();
  const router = useRouter();

  // Normalize action props to objects
  const orderActions =
    typeof showOrderActions === "boolean"
      ? {
          track: showOrderActions,
          cancel: showOrderActions,
          return: showOrderActions,
          retryPayment: showOrderActions,
        }
      : {
          track: showOrderActions.track ?? true,
          cancel: showOrderActions.cancel ?? true,
          return: showOrderActions.return ?? true,
          retryPayment: showOrderActions.retryPayment ?? true,
        };

  const itemActions =
    typeof showItemActions === "boolean"
      ? {
          support: showItemActions,
          review: showItemActions,
        }
      : {
          support: showItemActions.support ?? true,
          review: showItemActions.review ?? true,
        };

  const isReturnEligible = () => {
    if (!returnSettings?.enabled) return false;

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
  };

  // Check if order has an active return request
  const activeReturn = order.returnOrders?.[0];
  const hasActiveReturn = !!activeReturn;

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

  const getReturnStatusLabel = (
    status: ReturnOrderStatus,
    completedAt?: Date | string | null,
  ) => {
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
        return completedAt
          ? `Returned on ${dayjs(completedAt).format("DD-MMM-YYYY")}`
          : "Returned";
      case ReturnOrderStatus.CANCELLED:
        return "Return Cancelled";
      default:
        return status;
    }
  };

  const handleRetryPayment = () => {
    makePaymentOrderMutation.mutate(order.id, {
      onSuccess: (res) => {
        toast.success("Payment initiated successfully");
        if (res.data.data?.paymentUrl) {
          router.push(res.data.data.paymentUrl);
        }
      },
      onError: (error) => {
        const e = error as IApiError;
        toast.error(
          e?.response?.data?.message ||
            e?.message ||
            "Failed to initiate payment. Please try again.",
        );
      },
    });
  };

  return (
    <Card withBorder radius="md">
      {showOrderHeader && (
        <Card.Section className="bg-secondary px-2 py-3 flex flex-col md:flex-row justify-between">
          <div className="flex order-2 md:order-1 flex-col md:flex-row gap-2">
            <div className="md:w-[110px]">
              <p className="text-xs uppercase">Order Placed</p>
              <p className="text-sm font-semibold">
                {dayjs(order.createdAt).format("DD MMM, YYYY")}
              </p>
            </div>
            <div className="md:w-[80px]">
              <p className="text-xs uppercase">Total</p>
              <p className="text-sm font-semibold">₹{order.total}</p>
            </div>
            <div className="md:w-[110px]">
              <p className="text-xs uppercase">Ship To</p>
              <Popover
                width={400}
                position="bottom"
                withArrow
                shadow="md"
                opened={opened}
              >
                <Popover.Target>
                  <p
                    className="text-primary whitespace-nowrap flex items-center gap-0.5 text-sm"
                    onMouseEnter={open}
                    onMouseLeave={close}
                  >
                    {order.shippingAddress?.firstName}{" "}
                    {order.shippingAddress?.lastName}
                    <IoChevronDown />
                  </p>
                </Popover.Target>
                <Popover.Dropdown
                  className="text-sm"
                  style={{ pointerEvents: "none" }}
                >
                  <p>
                    <strong>
                      {order.shippingAddress?.firstName}
                      {order.shippingAddress?.lastName}
                    </strong>
                  </p>
                  <p>
                    {order.shippingAddress?.street},
                    {order.shippingAddress?.city},{order.shippingAddress?.state}
                    ,{order.shippingAddress?.zipCode}
                  </p>

                  {order.shippingAddress?.phone && (
                    <p>Phone: {order.shippingAddress?.phone}</p>
                  )}
                </Popover.Dropdown>
              </Popover>
            </div>
          </div>
          <div className="order-1 md:order-2  flex-wrap mb-1 md:mb-0">
            <p className="text-xs">Order # {order.id}</p>
            <p className="text-xs">Order No. {order.displayId}</p>
            {!single && (
              <div className="flex justify-end mt-1">
                <Anchor
                  component={Link}
                  className="text-xs"
                  underline="always"
                  href={`/account/orders/${order.id}`}
                >
                  View Order Details
                </Anchor>
              </div>
            )}
          </div>
        </Card.Section>
      )}
      <Card.Section className="p-3">
        <div className="flex flex-col lg:flex-row gap-3 justify-between lg:items-center">
          {showDeliveryStatus && (
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-base font-bold">
                  {order.deliveredAt &&
                  (order.status === OrderStatus.DELIVERED || hasActiveReturn)
                    ? `Delivered on ${dayjs(order.deliveredAt).format(
                        "DD-MMM-YYYY",
                      )}`
                    : order.status === OrderStatus.COMPLETED
                      ? "Your order is being shipped"
                      : order.status.split("_").join(" ")}
                </p>
                {hasActiveReturn && activeReturn && (
                  <Badge
                    variant="light"
                    color={getReturnStatusColor(activeReturn.status)}
                  >
                    {getReturnStatusLabel(
                      activeReturn.status,
                      activeReturn.completedAt,
                    )}
                  </Badge>
                )}
              </div>
              <p className="text-sm">
                Package{" "}
                {order.deliveredAt && order.status === OrderStatus.DELIVERED
                  ? "was"
                  : "will be"}
                handed to resident
              </p>
            </div>
          )}
          {showPaymentStatus && order.status !== OrderStatus.CANCELLED && (
            <div className="flex lg:flex-col lg:justify-center gap-2 items-center">
              <Badge
                variant="light"
                color={
                  order.payments?.method === "cashOnDelivery"
                    ? "yellow"
                    : order.payments?.status === PaymentStatus.PAID
                      ? "green"
                      : order.payments?.status === PaymentStatus.PENDING
                        ? "yellow"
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
                          : null}
              </Badge>

              {orderActions.retryPayment &&
                order.payments?.status !== PaymentStatus.PAID &&
                (order.payments?.method === "phonepe" ||
                  order.payments?.method === "ccavenue") && (
                  <Button
                    variant="outline"
                    size="xs"
                    loading={makePaymentOrderMutation.isPending}
                    onClick={handleRetryPayment}
                  >
                    Retry Payment
                  </Button>
                )}
            </div>
          )}

          {(orderActions.track ||
            orderActions.cancel ||
            orderActions.return) && (
            <div className="flex gap-2 w-[230px]">
              {orderActions.track &&
                !hasActiveReturn &&
                order.status !== OrderStatus.CANCELLED && (
                  <Button
                    component={Link}
                    href="https://track.beautybarn.in/"
                    target="_blank"
                    variant="default"
                    fullWidth
                    size="xs"
                  >
                    Track Order
                  </Button>
                )}
              {orderActions.cancel &&
                !hasActiveReturn &&
                order.status !== OrderStatus.CANCELLED &&
                order.payments?.status !== PaymentStatus.PAID && (
                  <Button
                    onClick={() =>
                      modals.openConfirmModal({
                        title: "Cancel Order",
                        children: (
                          <p>Are you sure you want to cancel this order?</p>
                        ),
                        labels: { confirm: "Confirm", cancel: "Cancel" },
                        onConfirm: () => cancelOrderMutation.mutate(order.id),
                      })
                    }
                    loading={cancelOrderMutation.isPending}
                    variant="outline"
                    color="red"
                    fullWidth
                    size="xs"
                  >
                    Cancel Order
                  </Button>
                )}
              {orderActions.return &&
                isReturnEligible() &&
                !hasActiveReturn && (
                  <Button
                    component={Link}
                    href={`/account/orders/${order.id}/return`}
                    variant="outline"
                    color="orange"
                    fullWidth
                    size="xs"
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
                  fullWidth
                  size="xs"
                >
                  View Return Request
                </Button>
              )}
              {order.status === OrderStatus.CANCELLED && (
                <Button
                  variant="outline"
                  color="red"
                  fullWidth
                  size="xs"
                  disabled
                >
                  Cancelled
                </Button>
              )}
            </div>
          )}
        </div>
        <div className="flex flex-col lg:flex-row gap-3  mt-3">
          <div className="flex-1 space-y-3">
            {order.orderItems.map((item) => (
              <OrderProductCard
                key={item.id}
                orderItem={item}
                showActions={itemActions}
              />
            ))}
          </div>
        </div>
      </Card.Section>
    </Card>
  );
};

export default OrderCard;
