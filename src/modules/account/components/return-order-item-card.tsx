"use client";

import { OrderLineResponse } from "@/modules/types/order";
import { Badge, Card, Checkbox } from "@mantine/core";
import Image from "next/image";
import { type FC } from "react";
import { Control, useController } from "react-hook-form";
import { ReturnFormData } from "../forms/return-order/types";

interface ReturnOrderItemCardProps {
  orderLine: OrderLineResponse;
  control: Control<ReturnFormData>;
  itemIndex: number;
}

const ReturnOrderItemCard: FC<ReturnOrderItemCardProps> = ({
  orderLine,
  control,
}) => {
  const {
    field: { value: selectedItems, onChange: onSelectedItemsChange },
  } = useController({
    name: "items",
    control,
  });

  const isSelected = selectedItems.some(
    (item) => item.orderLineId === orderLine.id,
  );

  const handleToggle = (checked: boolean) => {
    if (checked) {
      onSelectedItemsChange([
        ...selectedItems,
        {
          orderLineId: orderLine.id,
          quantity: orderLine.quantity,
        },
      ]);
    } else {
      onSelectedItemsChange(
        selectedItems.filter((item) => item.orderLineId !== orderLine.id),
      );
    }
  };

  const availableQuantity = orderLine.quantity;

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
              src={orderLine.imageAtOrder || "/placeholder.png"}
              alt={orderLine.productNameAtOrder || "Product"}
              fill
              className="object-cover rounded"
            />
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-sm mb-1">
              {orderLine.productNameAtOrder}
            </h4>
            {orderLine.variantNameAtOrder && (
              <p className="text-xs text-gray-600 mb-2">
                {orderLine.variantNameAtOrder}
              </p>
            )}
            <div className="flex items-center gap-2">
              <Badge variant="light" size="sm">
                Qty: {availableQuantity}
              </Badge>
              <span className="text-sm font-semibold">
                ₹{orderLine.unitPrice}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ReturnOrderItemCard;
