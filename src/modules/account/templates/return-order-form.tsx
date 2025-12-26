"use client";

import { useReturnSettings } from "@/modules/account/queries/use-return-settings";
import useOrder from "@/modules/order-success/queries/use-order";
import { Alert, Anchor, Breadcrumbs, Button, Skeleton } from "@mantine/core";
import { useRouter } from "next/navigation";
import { type FC } from "react";
import { IoArrowBack } from "react-icons/io5";
import { ReturnOrderForm } from "../forms/return-order";
import { useReturnEligibility } from "../forms/return-order";
import { ReturnOrderInfo } from "../components/return-order-info";

interface ReturnOrderTemplateProps {
  orderId: string;
}

const ReturnOrderTemplate: FC<ReturnOrderTemplateProps> = ({ orderId }) => {
  const router = useRouter();
  const { data: orderResponse, isLoading: isOrderLoading } = useOrder(orderId);
  const { data: returnSettings, isLoading: isSettingsLoading } =
    useReturnSettings();

  const order = orderResponse?.data?.data;

  const { eligibilityError, isEligible } = useReturnEligibility({
    order: order || undefined,
    returnSettings,
  });

  if (isOrderLoading || isSettingsLoading) {
    return (
      <div className="space-y-4">
        <Skeleton height={40} />
        <Skeleton height={200} />
        <Skeleton height={300} />
      </div>
    );
  }

  if (!order) {
    return (
      <Alert color="red" title="Order Not Found">
        The order you are trying to return could not be found.
      </Alert>
    );
  }

  const breadcrumbItems = [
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
      href: `/account/orders/${orderId}`,
    },
    {
      title: "Return Order",
    },
  ];

  return (
    <div className="pb-8">
      <Breadcrumbs className="my-5">
        {breadcrumbItems.map((item) => (
          <Anchor
            key={item.title}
            href={item.href}
            className={!item.href ? "text-gray-500" : ""}
          >
            {item.title}
          </Anchor>
        ))}
      </Breadcrumbs>

      <div className="flex items-center gap-3 mb-6">
        <Button
          variant="subtle"
          leftSection={<IoArrowBack />}
          onClick={() => router.back()}
        >
          Back
        </Button>
        <h1 className="text-2xl font-bold">Return Order</h1>
      </div>

      {eligibilityError && (
        <Alert color="red" title="Not Eligible for Return" className="mb-6">
          {eligibilityError}
        </Alert>
      )}

      {isEligible && (
        <>
          <ReturnOrderInfo order={order} returnSettings={returnSettings} />

          <ReturnOrderForm order={order} returnSettings={returnSettings} />
        </>
      )}
    </div>
  );
};

export default ReturnOrderTemplate;
