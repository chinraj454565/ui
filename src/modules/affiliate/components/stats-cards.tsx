"use client"

import { Card, Group, Text, SimpleGrid, ThemeIcon } from "@mantine/core"
import { FaMousePointer, FaShoppingCart, FaRupeeSign, FaPercent } from "react-icons/fa"
import type { FC } from "react"
import { AffiliateDashboardStats } from "@/modules/types/affiliate"

interface StatsCardsProps {
  stats: AffiliateDashboardStats
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

const StatsCards: FC<StatsCardsProps> = ({ stats }) => {
  const statsData = [
    {
      title: "Total Clicks",
      value: stats.totalClicks.toLocaleString(),
      icon: FaMousePointer,
      color: "blue",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders.toLocaleString(),
      icon: FaShoppingCart,
      color: "green",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(stats.totalRevenue),
      icon: FaRupeeSign,
      color: "orange",
    },
    {
      title: "Conversion Rate",
      value: `${stats.conversionRate.toFixed(2)}%`,
      icon: FaPercent,
      color: "pink",
    },
  ]

  return (
    <SimpleGrid cols={{ base: 2, md: 4 }} spacing="md">
      {statsData.map((stat) => (
        <Card key={stat.title} shadow="sm" padding="lg" radius="md" withBorder>
          <Group justify="space-between" mb="xs">
            <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
              {stat.title}
            </Text>
            <ThemeIcon color={stat.color} variant="light" size="sm">
              <stat.icon size={14} />
            </ThemeIcon>
          </Group>
          <Text size="xl" fw={700}>
            {stat.value}
          </Text>
        </Card>
      ))}
    </SimpleGrid>
  )
}

export default StatsCards
