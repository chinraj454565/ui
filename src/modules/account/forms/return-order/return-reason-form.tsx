import { IReturnSettings } from "@/modules/types/order";
import { Card, Select, Textarea } from "@mantine/core";
import { type FC } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { ReturnFormData } from "./types";

interface ReturnReasonFormProps {
  control: Control<ReturnFormData>;
  errors: FieldErrors<ReturnFormData>;
  returnSettings?: IReturnSettings;
}

export const ReturnReasonForm: FC<ReturnReasonFormProps> = ({
  control,
  errors,
  returnSettings,
}) => {
  return (
    <Card withBorder className="mb-6">
      <h2 className="text-lg font-semibold mb-4">Return Reason</h2>

      <Controller
        name="reason"
        control={control}
        rules={{ required: "Please select a return reason" }}
        render={({ field }) => (
          <Select
            {...field}
            label="Reason for Return"
            placeholder="Select a reason"
            data={
              returnSettings?.reasons?.map((reason: string) => ({
                value: reason,
                label: reason,
              })) || []
            }
            error={errors.reason?.message}
            required
            className="mb-4"
          />
        )}
      />

      <Controller
        name="comments"
        control={control}
        render={({ field }) => (
          <Textarea
            {...field}
            label="Additional Comments (Optional)"
            placeholder="Please provide any additional details about the return"
            minRows={4}
            error={errors.comments?.message}
          />
        )}
      />
    </Card>
  );
};
