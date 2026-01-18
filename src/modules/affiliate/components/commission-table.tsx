"use client"

import { Table, Badge, Text, Group, Stack, Pagination, Select } from "@mantine/core"
import type { FC } from "react"
import { AffiliateCommission } from "@/modules/types/affiliate"
import { useState } from "react"

interface CommissionTableProps {
  commissions: AffiliateCommission[]
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount)
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "PENDING":
      return "yellow"
    case "APPROVED":
      return "green"
    case "PAID":
      return "blue"
    case "REJECTED":
      return "red"
    default:
      return "gray"
  }
}

const CommissionTable: FC<CommissionTableProps> = ({ commissions }) => {
  const [statusFilter, setStatusFilter] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const perPage = 10

  const filteredCommissions = statusFilter
    ? commissions.filter((c) => c.status === statusFilter)
    : commissions

  const totalPages = Math.ceil(filteredCommissions.length / perPage)
  const paginatedCommissions = filteredCommissions.slice(
    (page - 1) * perPage,
    page * perPage
  )

  if (commissions.length === 0) {
    return (
      <Text c="dimmed" ta="center" py="xl">
        No commissions yet. Start promoting products to earn commissions!
      </Text>
    )
  }

  return (
    <Stack gap="md">
      <Group justify="space-between">
        <Text size="lg" fw={600}>
          Commission History
        </Text>
        <Select
          placeholder="Filter by status"
          clearable
          value={statusFilter}
          onChange={setStatusFilter}
          data={[
            { value: "PENDING", label: "Pending" },
            { value: "APPROVED", label: "Approved" },
            { value: "PAID", label: "Paid" },
            { value: "REJECTED", label: "Rejected" },
          ]}
          style={{ width: 150 }}
        />
      </Group>

      <div className="overflow-x-auto">
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Date</Table.Th>
              <Table.Th>Order</Table.Th>
              <Table.Th>Product</Table.Th>
              <Table.Th>Order Value</Table.Th>
              <Table.Th>Commission</Table.Th>
              <Table.Th>Status</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {paginatedCommissions.map((commission) => (
              <Table.Tr key={commission.id}>
                <Table.Td>
                  <Text size="sm">
                    {new Date(commission.createdAt).toLocaleDateString()}
                  </Text>
                </Table.Td>
                <Table.Td>
                  <Text size="sm" fw={500}>
                    #{commission.order?.displayId || "N/A"}
                  </Text>
                </Table.Td>
                <Table.Td>
                  <Text size="sm" lineClamp={1}>
                    {commission.orderItem?.product?.title || "Unknown Product"}
                  </Text>
                </Table.Td>
                <Table.Td>
                  <Text size="sm">{formatCurrency(commission.orderItemTotal)}</Text>
                </Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    <Text size="sm" fw={600} c="green">
                      {formatCurrency(commission.commissionAmount)}
                    </Text>
                    <Text size="xs" c="dimmed">
                      ({commission.commissionType === "PERCENTAGE"
                        ? `${commission.commissionRate}%`
                        : "Fixed"})
                    </Text>
                  </Group>
                </Table.Td>
                <Table.Td>
                  <Badge color={getStatusColor(commission.status)} size="sm">
                    {commission.status}
                  </Badge>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </div>

      {totalPages > 1 && (
        <Group justify="center">
          <Pagination
            total={totalPages}
            value={page}
            onChange={setPage}
            size="sm"
          />
        </Group>
      )}
    </Stack>
  )
}

export default CommissionTable
