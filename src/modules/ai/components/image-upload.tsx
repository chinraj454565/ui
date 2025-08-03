"use client";

import { Button } from "@mantine/core";
import Image from "next/image";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { FiUpload } from "react-icons/fi";

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  onAnalyze: () => void;
  onImageClear?: () => void;
  isLoading?: boolean;
}

export default function ImageUpload({
  onImageSelect,
  onAnalyze,
  onImageClear,
  isLoading,
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file) {
        // Create preview
        const reader = new FileReader();
        reader.onload = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);

        onImageSelect(file);
      }
    },
    [onImageSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png"],
    },
    maxFiles: 1,
    maxSize: 16 * 1024 * 1024, // 16MB
    disabled: isLoading,
  });

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-300
          ${
            isDragActive
              ? "border-primary bg-primary/10"
              : "border-primary/30 hover:border-primary/60"
          }
          ${isLoading ? "opacity-50 cursor-not-allowed" : ""}
        `}
      >
        <input {...getInputProps()} />

        {preview ? (
          <div className="space-y-6">
            <div className="relative">
              <Image
                unoptimized
                width={500}
                height={500}
                src={preview}
                alt="Uploaded skin image"
                className="w-full max-w-md mx-auto rounded-2xl shadow-lg object-cover"
                style={{ aspectRatio: "4/3" }}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Prevent dropzone click
                  onAnalyze();
                }}
                disabled={isLoading}
                className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 disabled:bg-pink-300 text-white px-6 py-3 rounded-full font-medium transition-colors min-w-[160px] justify-center"
              >
                <FiUpload className="w-4 h-4" />
                {isLoading ? "Analyzing..." : "Analyze Skin"}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation(); // Prevent dropzone click
                  setPreview(null);
                  onImageClear?.();
                  // Reset file input
                  const input = document.querySelector(
                    'input[type="file"]'
                  ) as HTMLInputElement;
                  if (input) input.value = "";
                }}
                disabled={isLoading}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 text-gray-700 px-6 py-3 rounded-full font-medium transition-colors min-w-[160px] justify-center"
              >
                🔄 Choose Different Image
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <FiUpload className="w-8 h-8 text-primary" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-gray-800">
                Upload Your Skin Image
              </h3>
              <p className="text-gray-600">
                {isDragActive
                  ? "Drop the image here..."
                  : "Drag and drop an image here, or click to select"}
              </p>
              <p className="text-sm text-gray-500">
                Supports: JPEG, PNG (Max. 16MB)
              </p>
            </div>

            <Button
              variant="filled"
              color="primary"
              radius="xl"
              size="md"
              disabled={isLoading}
            >
              Choose Image
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
