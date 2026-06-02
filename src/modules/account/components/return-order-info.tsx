import { OrderResponse } from "@/modules/types/order";
import { Alert, Badge, Card, Divider } from "@mantine/core";
import dayjs from "dayjs";
import { type FC } from "react";

interface ReturnOrderInfoProps {
  order: OrderResponse;
  /** From the sub-order's eligibility row. */
  windowExpiresAt?: string | null;
  policyText?: string | null;
}

export const ReturnOrderInfo: FC<ReturnOrderInfoProps> = ({
  order,
  windowExpiresAt,
  policyText,
}) => {
  const daysRemaining = windowExpiresAt
    ? Math.ceil(dayjs(windowExpiresAt).endOf("day").diff(dayjs().startOf("day"), "day", true))
    : null;

  return (
    <Card withBorder className="mb-6">
      <div className="flex flex-col md:flex-row md:items-center gap-2 mb-4">
        <p className="text-sm text-gray-600">Order #{order.orderNumber}</p>
        <Divider className="hidden md:block" orientation="vertical" />
        <p className="text-sm text-gray-600">
          Placed on {dayjs(order.placedAt).format("DD MMMM YYYY")}
        </p>
        <Divider className="hidden md:block" orientation="vertical" />
        <Badge variant="light" color="blue">
          {String(order.status).split("_").join(" ")}
        </Badge>
      </div>

      <Alert color="pink" className="mb-4">
        <p className="text-sm">
          {windowExpiresAt ? (
            <>
              You have{" "}
              <strong>
                {daysRemaining && daysRemaining > 0
                  ? `${daysRemaining} ${daysRemaining === 1 ? "day" : "days"} remaining`
                  : "today"}
              </strong>{" "}
              to return this order (until{" "}
              <strong>{dayjs(windowExpiresAt).format("DD MMMM YYYY")}</strong>).
            </>
          ) : (
            "Review the return policy below before submitting your request."
          )}
        </p>
        {policyText && <p className="text-sm mt-2">{policyText}</p>}
      </Alert>
    </Card>
  );
};
