"use client";

import ResponsiveModal from "@/modules/common/components/responsive-modal";
import ShadowDOMComponent from "@/modules/common/components/shadow-component";
import { usePageByHandle } from "@/modules/common/queries/use-handle-page";
import { Alert, Anchor, Stack } from "@mantine/core";
import { PiWarningCircle } from "react-icons/pi";
import { FC, useState } from "react";

const AddressWarning: FC = () => {
  const [opened, setOpened] = useState(false);
  const { data, isLoading, isError } = usePageByHandle("address-help");

  const htmlContent = data?.data?.content ?? "";
  const hasContent = !isLoading && !isError && htmlContent;

  return (
    <>
      <Alert
        icon={<PiWarningCircle size={16} />}
        color="yellow"
        variant="light"
        className="mb-4"
      >
        Your address may be incomplete. Please review and update your delivery
        address.{" "}
        {hasContent && (
          <Anchor
            size="sm"
            onClick={() => setOpened(true)}
            className="cursor-pointer underline"
          >
            Learn more
          </Anchor>
        )}
      </Alert>

      <ResponsiveModal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Address Help"
        size="xl"
        classNames={{
          header: "border-b",
          title: "text-center font-bold",
        }}
      >
        <Stack gap="md" className="p-sm py-3">
          {isLoading && <p>Loading...</p>}
          {isError && <p>Error loading content. Please try again later.</p>}
          {!isLoading && !isError && htmlContent && (
            <ShadowDOMComponent htmlContent={htmlContent} />
          )}
        </Stack>
      </ResponsiveModal>
    </>
  );
};

export default AddressWarning;
