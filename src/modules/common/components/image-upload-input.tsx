"use client";

import { useEffect, useState } from "react";
import { useController, Control, FieldValues, Path, RegisterOptions } from "react-hook-form";
import { Upload } from "antd";
import type { UploadFile, UploadProps } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import { toast } from "react-toastify";

const { Dragger } = Upload;

type FileResponse = {
  statusCode: number;
  success: boolean;
  data: {
    url: string;
  };
  path: string;
  message: string;
  meta: Record<string, unknown>;
};

type PresignedUploadResponse = {
  success: boolean;
  message: string;
  path: string;
  data?: {
    key: string;
    url: string;
    uploadUrl: string;
    method: "PUT";
    headers?: Record<string, string>;
    expiresIn?: number;
  };
};

interface ImageUploadInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  maxCount?: number;
  label?: string;
  description?: string;
  maxSize?: number;
  rules?: Omit<RegisterOptions<T>, "valueAsNumber" | "valueAsDate" | "setValueAs" | "disabled">;
}

export function ImageUploadInput<T extends FieldValues>({
  control,
  name,
  maxCount = 5,
  label,
  description,
  maxSize = 5,
  rules,
}: ImageUploadInputProps<T>) {
  const {
    field: { onChange, value },
    fieldState: { error },
  } = useController({
    name,
    control,
    rules,
  });

  const [fileList, setFileList] = useState<UploadFile[]>([]);

  // Sync fileList with value changes
  useEffect(() => {
    if (!value) {
      setFileList([]);
      return;
    }
    if (Array.isArray(value)) {
      const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL || "";
      const newFileList = value.map((url: string, index: number) => ({
        uid: `-${index}`,
        name: url.split("/").pop() || "file",
        status: "done" as const,
        url: url.startsWith("assets/") ? `${assetsUrl}/${url}` : url,
        thumbUrl: url.startsWith("assets/") ? `${assetsUrl}/${url}` : url,
      }));
      setFileList(newFileList);
    }
  }, [value]);

  const handlePresignedUpload: UploadProps["customRequest"] = async ({
    file,
    onProgress,
    onSuccess,
    onError,
  }) => {
    const uploadFile = file as File;

    try {
      onProgress?.({ percent: 20 });

      const endpointBase = process.env.NEXT_PUBLIC_API_URL || "/api/v1";
      const endpoint = `${endpointBase}/store/image/presigned`;

      const presignedResponse = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          fileName: uploadFile.name,
          contentType: uploadFile.type || "application/octet-stream",
        }),
      });

      let payload: PresignedUploadResponse | null = null;
      try {
        payload = (await presignedResponse.json()) as PresignedUploadResponse;
      } catch {
        payload = null;
      }

      if (
        !presignedResponse.ok ||
        !payload?.success ||
        !payload.data?.uploadUrl ||
        !payload.data?.url
      ) {
        throw new Error(payload?.message || "Failed to generate upload URL");
      }

      onProgress?.({ percent: 50 });

      const uploadHeaders: Record<string, string> = {
        ...(payload.data.headers || {}),
      };
      if (!uploadHeaders["Content-Type"]) {
        uploadHeaders["Content-Type"] =
          uploadFile.type || "application/octet-stream";
      }

      const uploadResponse = await fetch(payload.data.uploadUrl, {
        method: payload.data.method || "PUT",
        headers: uploadHeaders,
        body: uploadFile,
      });

      if (!uploadResponse.ok) {
        throw new Error("Failed to upload file to storage");
      }

      const response: FileResponse = {
        statusCode: 200,
        success: true,
        data: {
          url: payload.data.url,
        },
        path: payload.path || "/api/v1/store/image/presigned",
        message: "Image uploaded successfully",
        meta: {},
      };

      onProgress?.({ percent: 100 });
      onSuccess?.(response);
    } catch (error: any) {
      const errorMessage =
        error?.message || "Image upload failed. Please try again.";
      toast.error(errorMessage);
      onError?.(error as Error);
    }
  };

  const handleChange: UploadProps["onChange"] = ({
    file,
    fileList: newFileList,
  }) => {
    setFileList(newFileList);

    if (file.status === "done" && file.response) {
      const response = file.response as FileResponse;
      if (response.success) {
        const urls = newFileList
          .filter((f) => f.status === "done")
          .map((f) => {
            if (f.response) {
              return (f.response as FileResponse)?.data?.url;
            }
            return f.url || f.thumbUrl;
          })
          .filter((url): url is string => !!url);
        onChange(urls);
      } else {
        toast.error(response.message || `${file.name} upload failed.`);
      }
    }

    if (file.status === "error") {
      toast.error(`${file.name} upload failed.`);
    }
  };

  const beforeUpload = (file: File) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      toast.error("You can only upload image files!");
      return Upload.LIST_IGNORE;
    }

    const isLtMaxSize = file.size / 1024 / 1024 < maxSize;
    if (!isLtMaxSize) {
      toast.error(`Image must be smaller than ${maxSize}MB!`);
      return Upload.LIST_IGNORE;
    }

    return true;
  };

  const onRemove = (file: UploadFile) => {
    const newFileList = fileList.filter((item) => item.uid !== file.uid);
    setFileList(newFileList);

    const urls = newFileList
      .filter((f) => f.status === "done")
      .map((f) => {
        if (f.response) {
          return (f.response as FileResponse)?.data?.url;
        }
        return f.url || f.thumbUrl;
      })
      .filter((url): url is string => !!url);
    onChange(urls.length > 0 ? urls : undefined);
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2">{label}</label>
      )}
      {description && (
        <p className="text-sm text-gray-600 mb-2">{description}</p>
      )}
      <Dragger
        name="file"
        multiple
        customRequest={handlePresignedUpload}
        accept="image/*"
        maxCount={maxCount}
        beforeUpload={beforeUpload}
        onChange={handleChange}
        onRemove={onRemove}
        fileList={fileList}
        listType="picture-card"
        progress={{
          strokeColor: {
            "0%": "#ff69b4",
            "100%": "#ffb6c1",
          },
          strokeWidth: 3,
          format: (percent?: number) =>
            `${parseFloat((percent || 0).toFixed(2))}%`,
        }}
        showUploadList={{
          showPreviewIcon: true,
          showRemoveIcon: true,
        }}
        withCredentials
        style={{
          border: error ? "1px solid #ff4d4f" : "1px dashed #ff69b4",
        }}
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined style={{ color: "#ff69b4" }} />
        </p>
        <p className="ant-upload-text">
          Click or drag images to this area to upload
        </p>
        <p className="ant-upload-hint">
          Support for multiple images. Maximum {maxCount} images, max {maxSize}
          MB per file.
        </p>
      </Dragger>
      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </div>
  );
}
