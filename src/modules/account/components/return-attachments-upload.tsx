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
        Upload Images <span className="text-red-500">*</span>
      </h2>
      <p className="text-sm text-gray-600 mb-4">
        Please upload at least one image of the invoice and one image of the
        product/package to proceed with your return request.
      </p>

      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-medium mb-2">
            Invoice Image <span className="text-red-500">*</span>
          </h3>
          <ImageUploadInput
            control={control}
            name="invoiceImages"
            maxCount={3}
            maxSize={5}
            description="Upload a photo of your invoice/receipt"
            rules={{
              validate: (value) =>
                (Array.isArray(value) && value.length >= 1) ||
                "At least one invoice image is required",
            }}
          />
        </div>

        <div>
          <h3 className="text-sm font-medium mb-2">
            Product/Package Image <span className="text-red-500">*</span>
          </h3>
          <ImageUploadInput
            control={control}
            name="productImages"
            maxCount={5}
            maxSize={5}
            description="Upload a photo of the product or package"
            rules={{
              validate: (value) =>
                (Array.isArray(value) && value.length >= 1) ||
                "At least one product/package image is required",
            }}
          />
        </div>
      </div>
    </Card>
  );
};
