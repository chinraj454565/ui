"use client";

import {
  Card,
  Group,
  Text,
  Badge,
  ActionIcon,
  CopyButton,
  Tooltip,
  Stack,
  SimpleGrid,
} from "@mantine/core";
import { modals } from "@mantine/modals";
import {
  FaCopy,
  FaCheck,
  FaTrash,
  FaExternalLinkAlt,
  FaEye,
} from "react-icons/fa";
import { FaWhatsapp, FaFacebook, FaTwitter } from "react-icons/fa";
import type { FC } from "react";
import { AffiliateLink } from "@/modules/types/affiliate";
import { useDeleteAffiliateLink } from "../mutations/use-delete-affiliate-link";

interface LinkCardProps {
  link: AffiliateLink;
  baseUrl: string;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

const LinkCard: FC<LinkCardProps> = ({ link, baseUrl }) => {
  const deleteLink = useDeleteAffiliateLink();
  const fullUrl = `${baseUrl}/a/${link.code}`;
  const encodedUrl = encodeURIComponent(fullUrl);
  const shareText = encodeURIComponent(
    "Check out this amazing product from Beauty Barn!",
  );
  const targetName = link.product?.title || link.brand?.name || "Unknown";

  const handleDelete = () => {
    modals.openConfirmModal({
      title: "Delete Affiliate Link",
      children: (
        <Text size="sm">
          Are you sure you want to delete this link? This action cannot be
          undone.
        </Text>
      ),
      labels: { confirm: "Delete", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onConfirm: () => deleteLink.mutate(link.id),
    });
  };

  const handleViewDetails = () => {
    modals.open({
      title: "Affiliate Link Details",
      size: "lg",
      children: (
        <Stack gap="md">
          <Group justify="space-between" align="flex-start">
            <div>
              <Text fw={600}>{targetName}</Text>
              <Text size="xs" c="dimmed">
                {link.linkType === "PRODUCT" ? "Product" : "Brand"} link
              </Text>
            </div>
            <Badge color={link.linkType === "PRODUCT" ? "blue" : "purple"}>
              {link.linkType}
            </Badge>
          </Group>

          <Card bg="gray.0" p="sm" radius="sm">
            <Group justify="space-between" wrap="nowrap">
              <Text size="xs" c="dimmed" truncate style={{ flex: 1 }}>
                {fullUrl}
              </Text>
              <CopyButton value={fullUrl}>
                {({ copied, copy }) => (
                  <Tooltip label={copied ? "Copied!" : "Copy link"}>
                    <ActionIcon
                      color={copied ? "green" : "gray"}
                      variant="subtle"
                      onClick={copy}
                    >
                      {copied ? <FaCheck size={14} /> : <FaCopy size={14} />}
                    </ActionIcon>
                  </Tooltip>
                )}
              </CopyButton>
            </Group>
          </Card>

          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
            <Card withBorder radius="md" p="sm">
              <Text size="xs" c="dimmed">
                Total Clicks
              </Text>
              <Text fw={600}>{link.totalClicks.toLocaleString()}</Text>
            </Card>
            <Card withBorder radius="md" p="sm">
              <Text size="xs" c="dimmed">
                Total Orders
              </Text>
              <Text fw={600}>{link.totalOrders.toLocaleString()}</Text>
            </Card>
            <Card withBorder radius="md" p="sm">
              <Text size="xs" c="dimmed">
                Total Revenue
              </Text>
              <Text fw={600}>{formatCurrency(link.totalRevenue)}</Text>
            </Card>
            <Card withBorder radius="md" p="sm">
              <Text size="xs" c="dimmed">
                Total Commission
              </Text>
              <Text fw={600} c="green">
                {formatCurrency(link.totalCommission)}
              </Text>
            </Card>
          </SimpleGrid>

          <Text size="xs" c="dimmed">
            Created {new Date(link.createdAt).toLocaleDateString()}
          </Text>
        </Stack>
      ),
    });
  };

  return (
    <Card shadow="sm" padding="md" radius="md" withBorder>
      <Group justify="space-between" mb="sm" wrap="nowrap">
        <Group gap="xs" wrap="nowrap" style={{ flex: 1, minWidth: 0 }}>
          <Badge color={link.linkType === "PRODUCT" ? "blue" : "purple"}>
            {link.linkType}
          </Badge>
          <Text size="sm" fw={500} truncate>
            {targetName}
          </Text>
        </Group>
        <Group gap="xs" wrap="nowrap">
          <Tooltip label="View details">
            <ActionIcon variant="subtle" onClick={handleViewDetails}>
              <FaEye size={14} />
            </ActionIcon>
          </Tooltip>
          <ActionIcon
            color="red"
            variant="subtle"
            onClick={handleDelete}
            loading={deleteLink.isPending}
          >
            <FaTrash size={14} />
          </ActionIcon>
        </Group>
      </Group>

      {/* Link URL */}
      <Card bg="gray.0" p="xs" radius="sm" mb="sm">
        <Group justify="space-between" wrap="nowrap">
          <Text size="xs" c="dimmed" truncate style={{ flex: 1 }}>
            {fullUrl}
          </Text>
          <Group gap="xs">
            <CopyButton value={fullUrl}>
              {({ copied, copy }) => (
                <Tooltip label={copied ? "Copied!" : "Copy link"}>
                  <ActionIcon
                    color={copied ? "green" : "gray"}
                    variant="subtle"
                    onClick={copy}
                  >
                    {copied ? <FaCheck size={14} /> : <FaCopy size={14} />}
                  </ActionIcon>
                </Tooltip>
              )}
            </CopyButton>
            <Tooltip label="Open link">
              <ActionIcon
                component="a"
                href={fullUrl}
                target="_blank"
                variant="subtle"
                color="gray"
              >
                <FaExternalLinkAlt size={12} />
              </ActionIcon>
            </Tooltip>
          </Group>
        </Group>
      </Card>

      {/* Stats */}
      <Group justify="space-between" mb="sm">
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Clicks
          </Text>
          <Text size="sm" fw={600}>
            {link.totalClicks.toLocaleString()}
          </Text>
        </Stack>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Orders
          </Text>
          <Text size="sm" fw={600}>
            {link.totalOrders.toLocaleString()}
          </Text>
        </Stack>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Revenue
          </Text>
          <Text size="sm" fw={600}>
            {formatCurrency(link.totalRevenue)}
          </Text>
        </Stack>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Earned
          </Text>
          <Text size="sm" fw={600} c="green">
            {formatCurrency(link.totalCommission)}
          </Text>
        </Stack>
      </Group>

      {/* Share Buttons */}
      <Group gap="xs">
        <Text size="xs" c="dimmed">
          Share:
        </Text>
        <Tooltip label="WhatsApp">
          <ActionIcon
            component="a"
            href={`https://wa.me/?text=${shareText}%20${encodedUrl}`}
            target="_blank"
            color="green"
            variant="light"
            size="sm"
          >
            <FaWhatsapp size={14} />
          </ActionIcon>
        </Tooltip>
        <Tooltip label="Facebook">
          <ActionIcon
            component="a"
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
            target="_blank"
            color="blue"
            variant="light"
            size="sm"
          >
            <FaFacebook size={14} />
          </ActionIcon>
        </Tooltip>
        <Tooltip label="Twitter">
          <ActionIcon
            component="a"
            href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodedUrl}`}
            target="_blank"
            color="cyan"
            variant="light"
            size="sm"
          >
            <FaTwitter size={14} />
          </ActionIcon>
        </Tooltip>
      </Group>
    </Card>
  );
};

export default LinkCard;
