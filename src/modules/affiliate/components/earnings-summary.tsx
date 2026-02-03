"use client"

import { Card, Group, Text, Stack, Badge, Progress, Divider } from "@mantine/core"
import { FaClock, FaCheck, FaMoneyBillWave } from "react-icons/fa"
import type { FC } from "react"
import { AffiliateDashboardStats } from "@/modules/types/affiliate"

interface EarningsSummaryProps {
  stats: AffiliateDashboardStats
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount)
}

const EarningsSummary: FC<EarningsSummaryProps> = ({ stats }) => {
  const totalEarnings = stats.pendingCommission + stats.approvedCommission + stats.paidCommission
  const paidPercentage = totalEarnings > 0 ? (stats.paidCommission / totalEarnings) * 100 : 0

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Text size="lg" fw={600} mb="md">
        Earnings Summary
      </Text>

      <Stack gap="md">
        {/* Total Earnings */}
        <div>
          <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
            Total Earnings
          </Text>
          <Text size="xl" fw={700} c="green">
            {formatCurrency(totalEarnings)}
          </Text>
        </div>

        <Divider />

        {/* Pending */}
        <Group justify="space-between">
          <Group gap="xs">
            <Badge color="yellow" variant="light" leftSection={<FaClock size={10} />}>
              Pending
            </Badge>
            <Text size="sm" c="dimmed">
              Awaiting order completion
            </Text>
          </Group>
          <Text fw={600} c="yellow.7">
            {formatCurrency(stats.pendingCommission)}
          </Text>
        </Group>

        {/* Approved */}
        <Group justify="space-between">
          <Group gap="xs">
            <Badge color="green" variant="light" leftSection={<FaCheck size={10} />}>
              Approved
            </Badge>
            <Text size="sm" c="dimmed">
              Ready for payout
            </Text>
          </Group>
          <Text fw={600} c="green.7">
            {formatCurrency(stats.approvedCommission)}
          </Text>
        </Group>

        {/* Paid */}
        <Group justify="space-between">
          <Group gap="xs">
            <Badge color="blue" variant="light" leftSection={<FaMoneyBillWave size={10} />}>
              Paid
            </Badge>
            <Text size="sm" c="dimmed">
              Transferred to you
            </Text>
          </Group>
          <Text fw={600} c="blue.7">
            {formatCurrency(stats.paidCommission)}
          </Text>
        </Group>

        <Divider />

        {/* Progress Bar */}
        <div>
          <Group justify="space-between" mb="xs">
            <Text size="xs" c="dimmed">
              Payout Progress
            </Text>
            <Text size="xs" c="dimmed">
              {paidPercentage.toFixed(0)}% paid out
            </Text>
          </Group>
          <Progress
            value={paidPercentage}
            color="blue"
            size="sm"
            radius="xl"
          />
        </div>
      </Stack>
    </Card>
  )
}

export default EarningsSummary
