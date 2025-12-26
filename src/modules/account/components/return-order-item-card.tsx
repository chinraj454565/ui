"use client";

import { IOrderItem } from "@/modules/types/order";
import { Badge, Card, Checkbox } from "@mantine/core";
import Image from "next/image";
import { type FC } from "react";
import { Control, useController } from "react-hook-form";

interface ReturnOrderItemCardProps {
  orderItem: IOrderItem;
  control: Control<{
    orderId: string;
    reason: string;
    reasonCategory?: string;
    comments?: string;
    items: {
      orderItemId: string;
      quantity: number;
      reason?: string;
    }[];
    attachments?: string[];
  }>;
  itemIndex: number;
}

const ReturnOrderItemCard: FC<ReturnOrderItemCardProps> = ({
  orderItem,
  control,
  itemIndex,
}) => {
  const {
    field: { value: selectedItems, onChange: onSelectedItemsChange },
  } = useController({
    name: "items",
    control,
  });

  const isSelected = selectedItems.some(
    (item: { orderItemId: string; quantity: number; reason?: string }) =>
      item.orderItemId === orderItem.id
  );

  const handleToggle = (checked: boolean) => {
    if (checked) {
      onSelectedItemsChange([
        ...selectedItems,
        {
          orderItemId: orderItem.id,
          quantity: orderItem.quantity - (orderItem.returnedQuantity || 0),
          reason: "",
        },
      ]);
    } else {
      onSelectedItemsChange(
        selectedItems.filter(
          (item: { orderItemId: string }) => item.orderItemId !== orderItem.id
        )
      );
    }
  };

  const availableQuantity = orderItem.quantity - (orderItem.returnedQuantity || 0);

  if (availableQuantity <= 0) {
    return null;
  }

  return (
    <Card withBorder radius="md" className="mb-3">
      <div className="flex gap-4">
        <Checkbox
          checked={isSelected}
          onChange={(e) => handleToggle(e.currentTarget.checked)}
          className="mt-1"
        />
        <div className="flex flex-1 gap-4">
          <div className="relative w-20 h-20 flex-shrink-0">
            <Image
              src={
                orderItem.thumbnail?.startsWith("assets/")
                  ? `${process.env.NEXT_PUBLIC_ASSETS_URL}/${orderItem.thumbnail}`
                  : orderItem.thumbnail || "/placeholder.png"
              }
              alt={orderItem.title || "Product"}
              fill
              className="object-cover rounded"
            />
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-sm mb-1">{orderItem.title}</h4>
            {orderItem.description && (
              <p className="text-xs text-gray-600 mb-2">
                {orderItem.description}
              </p>
            )}
            <div className="flex items-center gap-2">
              <Badge variant="light" size="sm">
                Qty: {availableQuantity}
              </Badge>
              <span className="text-sm font-semibold">
                ₹{orderItem.unitPrice}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ReturnOrderItemCard;
