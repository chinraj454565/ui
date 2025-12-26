"use client";

import { IOrder, IReturnSettings } from "@/modules/types/order";
import { Button } from "@mantine/core";
import { useRouter } from "next/navigation";
import { type FC } from "react";
import { useForm } from "react-hook-form";
import { useCreateReturnRequest } from "../../mutations/use-create-return-request";
import { ReturnAttachmentsUpload } from "../../components/return-attachments-upload";
import { ReturnItemsSelection } from "../../components/return-items-selection";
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

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ReturnFormData>({
    defaultValues: {
      orderId: order.id,
      reason: "",
      reasonCategory: "",
      comments: "",
      items: [],
      attachments: [],
    },
  });

  const selectedItems = watch("items");

  const handleFormSubmit = (data: ReturnFormData) => {
    if (data.items.length === 0) {
      return;
    }

    createReturnMutation.mutate(
      {
        orderId: data.orderId,
        reason: data.reason,
        reasonCategory: data.reasonCategory,
        comments: data.comments,
        items: data.items,
        attachments: data.attachments,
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
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <ReturnItemsSelection
        orderItems={order.orderItems}
        control={control}
        selectedItemsCount={selectedItems.length}
      />

      <ReturnReasonForm
        control={control}
        errors={errors}
        returnSettings={returnSettings}
      />

      <ReturnAttachmentsUpload control={control} />

      <div className="flex gap-3 justify-end">
        <Button
          variant="outline"
          onClick={handleCancel}
          disabled={createReturnMutation.isPending}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          loading={createReturnMutation.isPending}
          disabled={selectedItems.length === 0}
        >
          Submit Return Request
        </Button>
      </div>
    </form>
  );
};
