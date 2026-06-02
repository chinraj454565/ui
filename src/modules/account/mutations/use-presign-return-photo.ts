import { returnOrderClient } from "@/api/clients/ReturnOrderClient";
import {
  ReturnPhotoPresignRequest,
  ReturnPhotoPresignResponse,
} from "@/modules/types/order";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

/** Hard server cap on a single upload, mirrored client-side for early rejection. */
export const RETURN_PHOTO_MAX_BYTES = 20 * 1024 * 1024;

/**
 * `mutateAsync` for the presign call, plus a tiny helper that performs
 * the actual S3 PUT. Callers can use either piece on its own:
 *
 *   const { presign, uploadToS3, uploadPhoto } = usePresignReturnPhoto();
 *
 *   // one-shot helper
 *   const { storageKey } = await uploadPhoto(file);
 *   // ...later pass storageKey in `photoKeys[]` of the create-return body.
 *
 * On error we surface a toast with the server-side message (e.g.
 * "fileSizeBytes must be <= 20 MiB") so the form layer doesn't have to
 * duplicate that logic.
 */
export const usePresignReturnPhoto = () => {
  const mutation = useMutation({
    mutationFn: async (
      body: ReturnPhotoPresignRequest,
    ): Promise<ReturnPhotoPresignResponse> => {
      const response = await returnOrderClient.presignPhoto(body);
      return response.data.data as ReturnPhotoPresignResponse;
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Failed to prepare photo upload. Please try again.";
      toast.error(message);
    },
  });

  /**
   * PUT the file bytes directly to S3 using the presigned URL. Returns
   * void; the storage key (returned by `presign`) is what the create-
   * return request uses.
   */
  const uploadToS3 = async (
    uploadUrl: string,
    file: Blob,
    contentType: string,
  ) => {
    const response = await fetch(uploadUrl, {
      method: "PUT",
      headers: { "Content-Type": contentType },
      body: file,
    });
    if (!response.ok) {
      throw new Error(
        `S3 upload failed (${response.status} ${response.statusText})`,
      );
    }
  };

  /**
   * Convenience: presign + S3 PUT in one call. Returns the storage key
   * the caller should attach to the create-return body.
   */
  const uploadPhoto = async (file: File): Promise<{ storageKey: string }> => {
    if (file.size > RETURN_PHOTO_MAX_BYTES) {
      throw new Error("Photo exceeds the 20 MiB upload limit");
    }
    const contentType = file.type || "application/octet-stream";
    const presigned = await mutation.mutateAsync({
      contentType,
      fileSizeBytes: file.size,
    });
    await uploadToS3(presigned.uploadUrl, file, contentType);
    return { storageKey: presigned.storageKey };
  };

  return {
    /** Raw presign mutation (`mutateAsync` + status flags). */
    presign: mutation,
    uploadToS3,
    uploadPhoto,
    isUploading: mutation.isPending,
  };
};
