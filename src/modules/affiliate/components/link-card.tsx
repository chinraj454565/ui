"use client"

import { Card, Group, Text, Badge, ActionIcon, CopyButton, Tooltip, Stack } from "@mantine/core"
import { FaCopy, FaCheck, FaTrash, FaExternalLinkAlt } from "react-icons/fa"
import { FaWhatsapp, FaFacebook, FaTwitter } from "react-icons/fa"
import type { FC } from "react"
import { AffiliateLink } from "@/modules/types/affiliate"
import { useDeleteAffiliateLink } from "../mutations/use-delete-affiliate-link"

interface LinkCardProps {
  link: AffiliateLink
  baseUrl: string
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

const LinkCard: FC<LinkCardProps> = ({ link, baseUrl }) => {
  const deleteLink = useDeleteAffiliateLink()
  const fullUrl = `${baseUrl}/a/${link.code}`
  const encodedUrl = encodeURIComponent(fullUrl)
  const shareText = encodeURIComponent("Check out this amazing product from Beauty Barn!")

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this link?")) {
      deleteLink.mutate(link.id)
    }
  }

  return (
    <Card shadow="sm" padding="md" radius="md" withBorder>
      <Group justify="space-between" mb="sm">
        <Group gap="xs">
          <Badge color={link.linkType === "PRODUCT" ? "blue" : "purple"}>
            {link.linkType}
          </Badge>
          <Text size="sm" fw={500} lineClamp={1}>
            {link.product?.title || link.brand?.name || "Unknown"}
          </Text>
        </Group>
        <ActionIcon
          color="red"
          variant="subtle"
          onClick={handleDelete}
          loading={deleteLink.isPending}
        >
          <FaTrash size={14} />
        </ActionIcon>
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
  )
}

export default LinkCard
