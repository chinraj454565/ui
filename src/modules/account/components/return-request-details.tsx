"use client";

import { IReturnOrder } from "@/modules/types/order";
import {
  Alert,
  Badge,
  Button,
  Card,
  Group,
  Image,
  Modal,
  Stack,
  Text,
} from "@mantine/core";
import { modals } from "@mantine/modals";
import { type FC, useState } from "react";
import { useCancelReturnRequest } from "../mutations/use-cancel-return-request";
import OImage from "@/modules/common/components/o-image";

interface ReturnRequestDetailsProps {
  returnRequest: IReturnOrder;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "REQUESTED":
      return "blue";
    case "APPROVED":
      return "green";
    case "REJECTED":
      return "red";
    case "INITIATED":
      return "cyan";
    case "COMPLETED":
      return "teal";
    case "CANCELLED":
      return "gray";
    default:
      return "gray";
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case "REQUESTED":
      return "Pending Approval";
    case "APPROVED":
      return "Approved";
    case "REJECTED":
      return "Rejected";
    case "INITIATED":
      return "In Progress";
    case "COMPLETED":
      return "Returned";
    case "CANCELLED":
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
        cancelMutation.mutate({ id: returnRequest.id });
      },
    });
  };

  const canCancel = returnRequest.status === "REQUESTED";

  return (
    <Card withBorder shadow="sm" p="lg" radius="md" className="mt-6">
      <Stack gap="md">
        <Group justify="space-between">
          <div>
            <Text size="lg" fw={600}>
              Return Request Details
            </Text>
            <Text size="sm" c="dimmed">
              Request ID: {returnRequest.id}
            </Text>
          </div>
          <Badge size="lg" color={getStatusColor(returnRequest.status)}>
            {getStatusLabel(returnRequest.status)}
          </Badge>
        </Group>

        {returnRequest.status === "REQUESTED" && (
          <Alert color="blue" title="Pending Review">
            Your return request is being reviewed. We&apos;ll notify you once
            it&apos;s approved or if we need more information.
          </Alert>
        )}

        {returnRequest.status === "APPROVED" && (
          <Alert color="green" title="Return Approved">
            Your return request has been approved. Please follow the
            instructions sent to your email.
          </Alert>
        )}

        {returnRequest.status === "COMPLETED" && (
          <Alert color="teal" title="Return Completed">
            Your return has been processed successfully
            {returnRequest.completedAt && (
              <> on {new Date(returnRequest.completedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}</>
            )}.
            {returnRequest.refundedAt ? (
              <> Your refund has been processed.</>
            ) : (
              <> Your refund is being processed.</>
            )}
          </Alert>
        )}

        {returnRequest.status === "REJECTED" && returnRequest.adminComments && (
          <Alert color="red" title="Return Rejected">
            {returnRequest.adminComments}
          </Alert>
        )}

        <div>
          <Text size="sm" fw={500} mb="xs">
            Reason for Return
          </Text>
          <Text size="sm">{returnRequest.reason}</Text>
        </div>

        {returnRequest.comments && (
          <div>
            <Text size="sm" fw={500} mb="xs">
              Additional Comments
            </Text>
            <Text size="sm">{returnRequest.comments}</Text>
          </div>
        )}

        {returnRequest.attachments && returnRequest.attachments.length > 0 && (
          <div>
            <Text size="sm" fw={500} mb="xs">
              Attachments
            </Text>
            <Group gap="md">
              {returnRequest.attachments.map((attachment, index) => (
                <button
                  onClick={() => setSelectedImage(attachment.url)}
                  key={attachment.id || index}
                >
                  <OImage
                    src={attachment.url}
                    alt={`Return attachment ${index + 1}`}
                    width={100}
                    height={100}
                    // radius="md"
                    // style={{ cursor: "pointer", objectFit: "cover" }}
                    // onClick={() => setSelectedImage(attachment.url)}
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

      {/* Image Preview Modal */}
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
            // style={{ width: "100%", height: "auto" }}
          />
        )}
      </Modal>
    </Card>
  );
};
