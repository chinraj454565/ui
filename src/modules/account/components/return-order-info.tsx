import { IOrder } from "@/modules/types/order";
import { IReturnSettings } from "@/modules/types/order";
import { Alert, Anchor, Badge, Card, Divider } from "@mantine/core";
import dayjs from "dayjs";
import { type FC } from "react";

interface ReturnOrderInfoProps {
  order: IOrder;
  returnSettings?: IReturnSettings;
}

export const ReturnOrderInfo: FC<ReturnOrderInfoProps> = ({
  order,
  returnSettings,
}) => {
  // Calculate the return deadline date and remaining days
  const getReturnInfo = () => {
    if (!returnSettings) return null;

    const baseDate =
      returnSettings.allowReturnDaysFrom === "delivery_date"
        ? order.deliveredAt
        : order.paidAt;

    if (!baseDate) return null;

    // The deadline is baseDate + (allowReturnDays - 1) because the base date itself is day 1
    // For example: 7 days from Dec 27 means Dec 27 (day 1) through Jan 2 (day 7)
    const deadline = dayjs(baseDate).add(returnSettings.allowReturnDays - 1, "day");
    // Calculate days remaining from the start of today to the end of the deadline day
    const today = dayjs().startOf("day");
    const deadlineEndOfDay = deadline.endOf("day");
    const daysRemaining = Math.ceil(deadlineEndOfDay.diff(today, "day", true));

    return {
      deadline,
      daysRemaining,
    };
  };

  const returnInfo = getReturnInfo();

  return (
    <Card withBorder className="mb-6">
      <div className="flex flex-col md:flex-row md:items-center gap-2 mb-4">
        <p className="text-sm text-gray-600">Order #{order.displayId}</p>
        <Divider className="hidden md:block" orientation="vertical" />
        <p className="text-sm text-gray-600">
          Placed on {dayjs(order.createdAt).format("DD MMMM YYYY")}
        </p>
        <Divider className="hidden md:block" orientation="vertical" />
        <Badge variant="light" color="blue">
          {order.status.split("_").join(" ")}
        </Badge>
      </div>

      <Alert color="pink" className="mb-4">
        <p className="text-sm">
          Returns are accepted within{" "}
          <strong>{returnSettings?.allowReturnDays} days</strong> of{" "}
          {returnSettings?.allowReturnDaysFrom === "delivery_date"
            ? "delivery"
            : "order placement"}
          {returnInfo && (
            <>
              . You have{" "}
              <strong>
                {returnInfo.daysRemaining > 0
                  ? `${returnInfo.daysRemaining} ${returnInfo.daysRemaining === 1 ? "day" : "days"} remaining`
                  : "today"}
              </strong>{" "}
              to return this order (until{" "}
              <strong>{returnInfo.deadline.format("DD MMMM YYYY")}</strong>)
            </>
          )}
          .
        </p>
        {returnSettings?.policyLink && (
          <Anchor
            href={returnSettings.policyLink}
            target="_blank"
            className="text-sm mt-2 inline-block"
          >
            View Return Policy
          </Anchor>
        )}
      </Alert>
    </Card>
  );
};
