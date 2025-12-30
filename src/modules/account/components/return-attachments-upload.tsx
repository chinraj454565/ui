import { Card } from "@mantine/core";
import { type FC } from "react";
import { Control } from "react-hook-form";
import { ImageUploadInput } from "../../common/components/image-upload-input";
import { ReturnFormData } from "../forms/return-order/types";

interface ReturnAttachmentsUploadProps {
  control: Control<ReturnFormData>;
}

export const ReturnAttachmentsUpload: FC<ReturnAttachmentsUploadProps> = ({
  control,
}) => {
  return (
    <Card withBorder className="mb-6">
      <h2 className="text-lg font-semibold mb-4">
        Upload Images (Optional)
      </h2>
      <p className="text-sm text-gray-600 mb-4">
        Upload images of the product if there are any defects or issues
      </p>

      <ImageUploadInput
        control={control}
        name="attachments"
        maxCount={5}
        maxSize={5}
        description="You can upload up to 5 images to support your return request"
      />
    </Card>
  );
};
