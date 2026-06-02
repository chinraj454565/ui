import { OrderLineResponse } from "@/modules/types/order";
import { Alert, Card } from "@mantine/core";
import { type FC } from "react";
import { Control } from "react-hook-form";
import ReturnOrderItemCard from "./return-order-item-card";
import { ReturnFormData } from "../forms/return-order/types";

interface ReturnItemsSelectionProps {
  orderLines: OrderLineResponse[];
  control: Control<ReturnFormData>;
  selectedItemsCount: number;
}

export const ReturnItemsSelection: FC<ReturnItemsSelectionProps> = ({
  orderLines,
  control,
  selectedItemsCount,
}) => {
  return (
    <Card withBorder className="mb-6">
      <h2 className="text-lg font-semibold mb-4">Select Items to Return</h2>
      <p className="text-sm text-gray-600 mb-4">
        Select the items you want to return from this order
      </p>

      {orderLines.map((line, index) => (
        <ReturnOrderItemCard
          key={line.id}
          orderLine={line}
          control={control}
          itemIndex={index}
        />
      ))}

      {selectedItemsCount === 0 && (
        <Alert color="yellow" className="mt-4">
          Please select at least one item to return
        </Alert>
      )}
    </Card>
  );
};
