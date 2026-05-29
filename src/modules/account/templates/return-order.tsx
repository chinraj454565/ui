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
import OrderCard from "../components/order-card";
import { useReturnByOrderId } from "../queries/use-return-by-order-id";
import { ReturnRequestDetails } from "../components/return-request-details";
import Link from "next/link";

interface ReturnOrderTemplateProps {
  orderId: string;
}

const ReturnOrderTemplate: FC<ReturnOrderTemplateProps> = ({ orderId }) => {
  const router = useRouter();
  const { data: orderResponse, isLoading: isOrderLoading } = useOrder(orderId);
  const { data: returnSettings, isLoading: isSettingsLoading } =
    useReturnSettings();
  const { data: existingReturn, isLoading: isReturnLoading } =
    useReturnByOrderId(orderId);
  const {
    vendors,
    anyReturnable,
    firstIneligibleReason,
    isLoading: isEligibilityLoading,
  } = useReturnEligibility(orderId);

  const order = orderResponse?.data?.data;
  const returnableVendor = vendors.find((v) => v.returnable);

  if (
    isOrderLoading ||
    isSettingsLoading ||
    isReturnLoading ||
    isEligibilityLoading
  ) {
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
      <Alert color="pink" title="Order Not Found">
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

  // Returns globally disabled by admin, or none of this order's sub-orders
  // are currently returnable → show why (server-supplied reason code).
  const returnsDisabled = !returnSettings?.enabled;

  return (
    <div className="pb-8">
      <Breadcrumbs className="my-5">
        {breadcrumbItems.map((item) => (
          <Anchor
            component={Link}
            key={item.title}
            href={item.href ?? "#"}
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

      {/* Show existing return request if one already exists */}
      {existingReturn && (
        <>
          <OrderCard
            single
            order={order}
            showOrderActions={false}
            showItemActions={false}
            showDeliveryStatus={false}
            showPaymentStatus={false}
          />

          <ReturnRequestDetails returnRequest={existingReturn} />
        </>
      )}

      {/* Otherwise, show the return form when eligible */}
      {!existingReturn && (
        <>
          {(returnsDisabled || !anyReturnable || !returnableVendor) && (
            <Alert color="pink" title="Not Eligible for Return" className="mb-6">
              {returnsDisabled
                ? "Returns are currently disabled."
                : firstIneligibleReason
                  ? `This order is not currently returnable (${firstIneligibleReason}).`
                  : "This order is not currently returnable."}
            </Alert>
          )}

          {!returnsDisabled && anyReturnable && returnableVendor && (
            <>
              <ReturnOrderInfo
                order={order}
                windowExpiresAt={returnableVendor.windowExpiresAt}
                policyText={returnableVendor.policyText}
              />

              <OrderCard
                single
                order={order}
                showOrderActions={false}
                showItemActions={false}
                showDeliveryStatus={false}
                showPaymentStatus={false}
              />

              <ReturnOrderForm order={order} vendor={returnableVendor} />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default ReturnOrderTemplate;
