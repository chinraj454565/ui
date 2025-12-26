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

      <Alert color="blue" className="mb-4">
        <p className="text-sm">
          Returns are accepted within{" "}
          <strong>{returnSettings?.allowReturnDays} days</strong> of{" "}
          {returnSettings?.allowReturnDaysFrom === "delivery_date"
            ? "delivery"
            : "order placement"}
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
