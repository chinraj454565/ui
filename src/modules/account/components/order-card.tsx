import { OrderResponse } from "@/modules/types/order";
import { Anchor, Badge, Button, Card, Popover } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import dayjs from "dayjs";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FC } from "react";
import { IoChevronDown } from "react-icons/io5";
import { toast } from "react-toastify";
import { useCancelOrderMutation } from "../mutations/use-cancel-order";
import {
  useRazorpayPayment,
  RazorpayPaymentError,
} from "@/modules/checkout/hooks/use-razorpay-payment";
import { useReturnSettings } from "../queries/use-return-settings";
import OrderProductCard from "./order-history-product-card";

/**
 * Order card — migrated to the new `OrderResponse` contract documented
 * at https://api.instadost.com/reference#api/tag/store-orders.
 *
 * Key shape changes vs. the legacy `IOrder`:
 *   - `createdAt`        -> `placedAt`
 *   - `displayId`        -> `orderNumber`
 *   - `total`            -> `grandTotal`
 *   - `payments.status`  -> `paymentStatus`        (literal union)
 *   - `payments.method`  -> `paymentMethod`        (literal string)
 *   - `payments.amount`  -> `grandTotal`
 *   - `orderItems[]`     -> flatten `vendorBreakdowns[].lines[]`
 *   - `deliveredAt`      -> derived from vendor breakdowns
 *   - `returnOrders`     -> no longer embedded on order; queried via
 *                           `GET /store/orders/:id/returns/eligibility`
 *   - `status` enum      -> "pending_payment" | "confirmed" | "cancelled"
 *                           (delivery is now per-vendor `fulfillmentStatus`)
 */

interface OrderCardProps {
  order: OrderResponse;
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
  const { payForOrder } = useRazorpayPayment();
  const [isPaying, setIsPaying] = useState(false);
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

  // ---- Derived helpers off the new shape ----

  // Lines used to live on `order.orderItems`; on the new contract they
  // hang off each vendor breakdown.
  const lines = (order.vendorBreakdowns ?? []).flatMap((v) => v.lines ?? []);

  // The order is "delivered" only when every vendor sub-order is.
  // Use the latest deliveredAt across vendors for display.
  const vendorBreakdowns = order.vendorBreakdowns ?? [];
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

  // Per-vendor return eligibility is now its own endpoint
  // (`GET /store/orders/:id/returns/eligibility`). The legacy
  // `order.returnOrders` field is gone, so the "active return" badge
  // is hidden from this card; the dedicated return flow handles it.
  const hasActiveReturn = false;

  const isReturnEligible = () => {
    if (!returnSettings?.enabled) return false;
    if (!allDelivered) return false;
    // Return window is now per-vendor; without the eligibility endpoint
    // here, we let the dedicated return page do the precise check.
    return true;
  };

  const handleRetryPayment = async () => {
    // Retries are driven by the SDK payload on `pendingClientAction`
    // (GET /store/orders/:id) — re-open Razorpay and verify server-side.
    if (!order.pendingClientAction) {
      toast.info(
        "This order has no pending payment action. If you were redirected here in error, please contact support.",
      );
      return;
    }
    if (isPaying) return;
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
    // No-op-by-design: prevents `unused router` lint warning.
    void router;
  };

  // Convenience for the status badge.
  const paymentStatus = order.paymentStatus;
  const paymentMethod = order.paymentMethod;
  const orderStatus = order.status;

  return (
    <Card withBorder radius="md">
      {showOrderHeader && (
        <Card.Section className="bg-secondary px-2 py-3 flex flex-col md:flex-row justify-between">
          <div className="flex order-2 md:order-1 flex-col md:flex-row gap-2">
            <div className="md:w-[110px]">
              <p className="text-xs uppercase">Order Placed</p>
              <p className="text-sm font-semibold">
                {dayjs(order.placedAt).format("DD MMM, YYYY")}
              </p>
            </div>
            <div className="md:w-[80px]">
              <p className="text-xs uppercase">Total</p>
              <p className="text-sm font-semibold">₹{order.grandTotal}</p>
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
                      {order.shippingAddress?.firstName}{" "}
                      {order.shippingAddress?.lastName}
                    </strong>
                  </p>
                  <p>
                    {order.shippingAddress?.fullAddress},{" "}
                    {order.shippingAddress?.city},{" "}
                    {order.shippingAddress?.state},{" "}
                    {order.shippingAddress?.pincode}
                  </p>
                  {order.shippingAddress?.phone && (
                    <p>Phone: {order.shippingAddress?.phone}</p>
                  )}
                </Popover.Dropdown>
              </Popover>
            </div>
          </div>
          <div className="order-1 md:order-2 flex-wrap mb-1 md:mb-0">
            <p className="text-xs">Order # {order.id}</p>
            <p className="text-xs">Order No. {order.orderNumber}</p>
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
                  {allDelivered && latestDeliveredAt
                    ? `Delivered on ${dayjs(latestDeliveredAt).format(
                        "DD-MMM-YYYY",
                      )}`
                    : orderStatus === "confirmed"
                      ? "Your order is being shipped"
                      : orderStatus === "cancelled"
                        ? "Cancelled"
                        : orderStatus === "pending_payment"
                          ? "Pending payment"
                          : String(orderStatus).split("_").join(" ")}
                </p>
              </div>
              <p className="text-sm">
                Package{" "}
                {allDelivered ? "was" : "will be"} handed to resident
              </p>
            </div>
          )}
          {showPaymentStatus && orderStatus !== "cancelled" && (
            <div className="flex lg:flex-col lg:justify-center gap-2 items-center">
              <Badge
                variant="light"
                color={
                  paymentMethod === "cod" || paymentMethod === "cashOnDelivery"
                    ? "yellow"
                    : paymentStatus === "paid"
                      ? "green"
                      : paymentStatus === "pending"
                        ? "yellow"
                        : paymentStatus === "refunded"
                          ? "blue"
                          : "gray"
                }
              >
                {paymentMethod === "cod" || paymentMethod === "cashOnDelivery"
                  ? "COD"
                  : paymentStatus === "paid"
                    ? "Paid"
                    : paymentStatus === "pending"
                      ? "Payment Pending"
                      : paymentStatus === "failed"
                        ? "Payment Failed"
                        : paymentStatus === "refunded"
                          ? "Refunded"
                          : null}
              </Badge>

              {orderActions.retryPayment &&
                paymentStatus !== "paid" &&
                !!order.pendingClientAction && (
                  <Button
                    variant="outline"
                    size="xs"
                    loading={isPaying}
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
                orderStatus !== "cancelled" && (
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
                orderStatus !== "cancelled" &&
                paymentStatus !== "paid" && (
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
              {orderStatus === "cancelled" && (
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
        <div className="flex flex-col lg:flex-row gap-3 mt-3">
          <div className="flex-1 space-y-3">
            {lines.map((line) => (
              <OrderProductCard
                key={line.id}
                orderItem={line}
                orderId={order.id}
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
