"use client"

import { useState } from "react"
import { useController, Control } from "react-hook-form"
import { Upload } from "antd"
import type { UploadFile, UploadProps } from "antd"
import { InboxOutlined } from "@ant-design/icons"
import { toast } from "react-toastify"

const { Dragger } = Upload

type FileResponse = {
  statusCode: number
  success: boolean
  data: {
    url: string
  }
  path: string
  message: string
  meta: Record<string, unknown>
}

interface ReviewImageUploadProps {
  control: Control<any>
  name: string
  maxCount?: number
}

export function ReviewImageUpload({
  control,
  name,
  maxCount = 5,
}: ReviewImageUploadProps) {
  const {
    field: { onChange, value },
    fieldState: { error },
  } = useController({
    name,
    control,
  })

  const [fileList, setFileList] = useState<UploadFile[]>(() => {
    if (!value) return []
    if (Array.isArray(value)) {
      return value.map((url: string, index: number) => ({
        uid: `-${index}`,
        name: url.split("/").pop() || "file",
        status: "done" as const,
        url: url.startsWith("assets/")
          ? `${process.env.NEXT_PUBLIC_ASSETS_URL}/${url}`
          : url,
        thumbUrl: url.startsWith("assets/")
          ? `${process.env.NEXT_PUBLIC_ASSETS_URL}/${url}`
          : url,
      }))
    }
    return []
  })

  const handleChange: UploadProps["onChange"] = ({ file, fileList: newFileList }) => {
    setFileList(newFileList)

    if (file.status === "done" && file.response) {
      const response = file.response as FileResponse
      if (response.success) {
        const urls = newFileList
          .filter((f) => f.status === "done")
          .map((f) => (f.response as FileResponse)?.data?.url)
          .filter(Boolean)
        onChange(urls)
      }
    }

    if (file.status === "error") {
      toast.error(`${file.name} upload failed.`)
    }
  }

  const beforeUpload = (file: File) => {
    const isImage = file.type.startsWith("image/")
    if (!isImage) {
      toast.error("You can only upload image files!")
      return Upload.LIST_IGNORE
    }

    const isLt5M = file.size / 1024 / 1024 < 5
    if (!isLt5M) {
      toast.error("Image must be smaller than 5MB!")
      return Upload.LIST_IGNORE
    }

    return true
  }

  const onRemove = (file: UploadFile) => {
    const newFileList = fileList.filter((item) => item.uid !== file.uid)
    setFileList(newFileList)

    const urls = newFileList
      .filter((f) => f.status === "done" && f.response)
      .map((f) => (f.response as FileResponse).data?.url)
      .filter((url): url is string => !!url)
    onChange(urls)
  }

  return (
    <div className="w-full">
      <Dragger
        name="file"
        multiple
        action="/api/v1/store/image/upload"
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
          border: error ? "1px solid #ff4d4f" : "1px dashed #d9d9d9",
        }}
      >
        <p className="ant-upload-drag-icon text-primary-500">
          <InboxOutlined className="!text-primary-500" />
        </p>
        <p className="ant-upload-text">
          Click or drag images to this area to upload
        </p>
        <p className="ant-upload-hint">
          Support for multiple images. Maximum {maxCount} images, max 5MB per file.
        </p>
      </Dragger>
      {error && (
        <p className="text-red-500 text-sm mt-1">{error.message}</p>
      )}
    </div>
  )
}
