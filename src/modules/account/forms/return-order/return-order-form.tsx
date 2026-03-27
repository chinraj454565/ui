"use client";

import { IOrder, IReturnSettings } from "@/modules/types/order";
import { Button } from "@mantine/core";
import { useRouter } from "next/navigation";
import { type FC, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useCreateReturnRequest } from "../../mutations/use-create-return-request";
import { ReturnAttachmentsUpload } from "../../components/return-attachments-upload";
import { ReturnReasonForm } from "./return-reason-form";
import { ReturnFormData } from "./types";

interface ReturnOrderFormProps {
  order: IOrder;
  returnSettings?: IReturnSettings;
}

export const ReturnOrderForm: FC<ReturnOrderFormProps> = ({
  order,
  returnSettings,
}) => {
  const router = useRouter();
  const createReturnMutation = useCreateReturnRequest();

  // Automatically include all order items with their full quantities
  const defaultItems = useMemo(
    () =>
      order.orderItems.map((item) => ({
        orderItemId: item.id,
        quantity: item.quantity,
      })),
    [order.orderItems]
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ReturnFormData>({
    defaultValues: {
      orderId: order.id,
      reason: "",
      reasonCategory: "",
      comments: "",
      items: defaultItems,
      invoiceImages: [],
      productImages: [],
    },
  });

  const handleFormSubmit = (data: ReturnFormData) => {
    const attachments = [
      ...(data.invoiceImages || []),
      ...(data.productImages || []),
    ];

    createReturnMutation.mutate(
      {
        orderId: data.orderId,
        reason: data.reason,
        reasonCategory: data.reasonCategory,
        comments: data.comments,
        items: defaultItems,
        attachments,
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
        returnSettings={returnSettings}
      />

      <ReturnAttachmentsUpload control={control} />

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
