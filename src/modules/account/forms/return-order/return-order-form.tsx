"use client";

import {
  OrderResponse,
  ReturnEligibilityVendor,
} from "@/modules/types/order";
import { Button } from "@mantine/core";
import { useRouter } from "next/navigation";
import { type FC, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useCreateReturnRequest } from "../../mutations/use-create-return-request";
import { ReturnReasonForm } from "./return-reason-form";
import { ReturnFormData } from "./types";

interface ReturnOrderFormProps {
  order: OrderResponse;
  /** The currently-returnable sub-order, from the eligibility endpoint. */
  vendor: ReturnEligibilityVendor;
}

export const ReturnOrderForm: FC<ReturnOrderFormProps> = ({
  order,
  vendor,
}) => {
  const router = useRouter();
  const createReturnMutation = useCreateReturnRequest();

  // Returns are per sub-order now: include every line of the chosen
  // sub-order at its full ordered quantity (mirrors the previous
  // "return the whole order" behaviour, scoped to one vendor).
  const subOrder = useMemo(
    () =>
      (order.vendorBreakdowns ?? []).find(
        (v) => v.id === vendor.orderVendorId,
      ),
    [order.vendorBreakdowns, vendor.orderVendorId],
  );

  const defaultItems = useMemo(
    () =>
      (subOrder?.lines ?? []).map((line) => ({
        orderLineId: line.id,
        quantity: line.quantity,
      })),
    [subOrder?.lines],
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ReturnFormData>({
    defaultValues: {
      orderVendorId: vendor.orderVendorId,
      reasonCode: "",
      reasonNotes: "",
      items: defaultItems,
      photoKeys: [],
    },
  });

  const handleFormSubmit = (data: ReturnFormData) => {
    createReturnMutation.mutate(
      {
        orderId: order.id,
        payload: {
          orderVendorId: data.orderVendorId,
          reasonCode: data.reasonCode,
          reasonNotes: data.reasonNotes,
          lines: data.items,
          // Photo upload is pending re-wire to the presign flow
          // (usePresignReturnPhoto). `photoKeys` is optional server-side.
          photoKeys: data.photoKeys,
        },
      },
      {
        onSuccess: () => {
          router.push(`/account/orders/${order.id}`);
        },
        onError: (error: unknown) => {
          console.error("Failed to create return request:", error);
        },
      },
    );
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="mt-6">
      <ReturnReasonForm
        control={control}
        errors={errors}
        reasons={vendor.eligibleReasons ?? []}
      />

      <div className="flex gap-3 justify-end mt-6">
        <Button
          variant="outline"
          onClick={handleCancel}
          disabled={createReturnMutation.isPending}
        >
          Cancel
        </Button>
        <Button type="submit" loading={createReturnMutation.isPending}>
          Submit Return Request
        </Button>
      </div>
    </form>
  );
};
