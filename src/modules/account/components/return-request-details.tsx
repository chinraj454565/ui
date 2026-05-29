"use client";

import { ReturnResponse } from "@/modules/types/order";
import {
  Alert,
  Badge,
  Button,
  Card,
  Group,
  Modal,
  Stack,
  Text,
} from "@mantine/core";
import { modals } from "@mantine/modals";
import { type FC, useState } from "react";
import { useCancelReturnRequest } from "../mutations/use-cancel-return-request";
import OImage from "@/modules/common/components/o-image";

interface ReturnRequestDetailsProps {
  returnRequest: ReturnResponse;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "requested":
      return "blue";
    case "approved":
      return "green";
    case "picked_up":
      return "cyan";
    case "received":
      return "indigo";
    case "qc_passed":
    case "refunded":
      return "teal";
    case "qc_failed":
    case "rejected":
      return "red";
    case "cancelled":
      return "gray";
    default:
      return "gray";
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case "requested":
      return "Pending Approval";
    case "approved":
      return "Approved";
    case "picked_up":
      return "Picked Up";
    case "received":
      return "Received";
    case "qc_passed":
      return "Quality Check Passed";
    case "qc_failed":
      return "Quality Check Failed";
    case "refunded":
      return "Refunded";
    case "rejected":
      return "Rejected";
    case "cancelled":
      return "Cancelled";
    default:
      return status;
  }
};

export const ReturnRequestDetails: FC<ReturnRequestDetailsProps> = ({
  returnRequest,
}) => {
  const cancelMutation = useCancelReturnRequest();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleCancel = () => {
    modals.openConfirmModal({
      title: "Cancel Return Request",
      children: (
        <Text size="sm">
          Are you sure you want to cancel this return request? This action
          cannot be undone.
        </Text>
      ),
      labels: { confirm: "Yes, Cancel Request", cancel: "No, Keep It" },
      confirmProps: { color: "red" },
      onConfirm: () => {
        cancelMutation.mutate({
          orderId: returnRequest.orderId,
          returnId: returnRequest.id,
        });
      },
    });
  };

  // The API allows withdrawal only until the courier confirms pickup.
  const canCancel =
    !returnRequest.pickedUpAt &&
    (returnRequest.status === "requested" ||
      returnRequest.status === "approved");

  const photoUrls = (returnRequest.photos ?? [])
    .map((p) => p.url)
    .filter((url): url is string => !!url);

  return (
    <Card withBorder shadow="sm" p="lg" radius="md" className="mt-6">
      <Stack gap="md">
        <Group justify="space-between">
          <div>
            <Text size="lg" fw={600}>
              Return Request Details
            </Text>
            <Text size="sm" c="dimmed">
              Request #: {returnRequest.returnNumber}
            </Text>
          </div>
          <Badge size="lg" color={getStatusColor(returnRequest.status)}>
            {getStatusLabel(returnRequest.status)}
          </Badge>
        </Group>

        {returnRequest.status === "requested" && (
          <Alert color="blue" title="Pending Review">
            Your return request is being reviewed. We&apos;ll notify you once
            it&apos;s approved or if we need more information.
          </Alert>
        )}

        {returnRequest.status === "approved" && (
          <Alert color="green" title="Return Approved">
            Your return request has been approved. Please follow the
            instructions sent to your email.
          </Alert>
        )}

        {returnRequest.status === "refunded" && (
          <Alert color="teal" title="Refund Processed">
            Your return has been processed and your refund has been issued
            {returnRequest.refundedAt && (
              <>
                {" "}
                on{" "}
                {new Date(returnRequest.refundedAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </>
            )}
            .
          </Alert>
        )}

        {returnRequest.status === "rejected" && returnRequest.rejectionReason && (
          <Alert color="red" title="Return Rejected">
            {returnRequest.rejectionReason}
          </Alert>
        )}

        <div>
          <Text size="sm" fw={500} mb="xs">
            Reason for Return
          </Text>
          <Text size="sm">{returnRequest.reasonCode}</Text>
        </div>

        {returnRequest.reasonNotes && (
          <div>
            <Text size="sm" fw={500} mb="xs">
              Additional Comments
            </Text>
            <Text size="sm">{returnRequest.reasonNotes}</Text>
          </div>
        )}

        {photoUrls.length > 0 && (
          <div>
            <Text size="sm" fw={500} mb="xs">
              Attachments
            </Text>
            <Group gap="md">
              {photoUrls.map((url, index) => (
                <button onClick={() => setSelectedImage(url)} key={url}>
                  <OImage
                    src={url}
                    alt={`Return attachment ${index + 1}`}
                    width={100}
                    height={100}
                  />
                </button>
              ))}
            </Group>
          </div>
        )}

        {canCancel && (
          <Group justify="flex-end" mt="md">
            <Button
              color="red"
              variant="outline"
              onClick={handleCancel}
              loading={cancelMutation.isPending}
            >
              Cancel Return Request
            </Button>
          </Group>
        )}
      </Stack>

      <Modal
        opened={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        size="xl"
        title="Attachment Preview"
      >
        {selectedImage && (
          <OImage
            src={selectedImage}
            alt="Attachment preview"
            width={1000}
            height={1000}
            className="w-full h-auto"
          />
        )}
      </Modal>
    </Card>
  );
};
