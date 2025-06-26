import { useRouter } from "next/navigation"
import Image from "next/image"
import { useQueryState } from "nuqs"
import { Badge, Card, Pagination, Skeleton, Table, Title } from "@mantine/core"
import dayjs from "dayjs"
import type { FC } from "react"

import useSkinAnalysis from "../../queries/use-skinAnalysis"
import ResponseRender from "@/components/common/response-render"
import { usePagination } from "@/modules/common/hooks/usePagination"
import { SkinAnalysisStatus } from "@/modules/types/skinAnalysis"

interface SkinAnalysisHistoryTableProps {}

const fallbackItem = {
  id: "cmc1z2s7p000iefyciirmj1py",
  customerId: "cm9pdxd9b000a10bcpep7l915",
  customer: { firstName: "Sample User" },
  imageUrl:
    "https://beautybarn-new.blr1.cdn.digitaloceanspaces.com/assets/2025/6/ahkeer9rusc",
  status: "PENDING",
  skinType: "Normal",
  skinTone: "Medium",
  perceivedAge: 25,
  eyeAge: 24,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

export const StatusBadge = ({ status }: { status: SkinAnalysisStatus }) => {
  const statusMap: Record<
    SkinAnalysisStatus,
    { label: string; color: string }
  > = {
    PENDING: { label: "Pending", color: "yellow" },
    IN_PROGRESS: { label: "In Progress", color: "blue" },
    COMPLETED: { label: "Completed", color: "green" },
    CANCELLED: { label: "Cancelled", color: "red" },
  }

  const badge = statusMap[status] || { label: status, color: "gray" }

  return <Badge color={badge.color}>{badge.label}</Badge>
}

const SkinAnalysisHistoryTable: FC<SkinAnalysisHistoryTableProps> = () => {
  const router = useRouter()
  const [page, setPage] = useQueryState("page")
  const { requestParams } = usePagination()
  const { data, isLoading } = useSkinAnalysis({ ...requestParams })

  const actualItems = data?.data?.data?.length ? data.data.data : [fallbackItem]

  const columns = [
    { accessor: "image", title: "Image" },
    { accessor: "customer", title: "Customer" },
    {
      accessor: "status",
      title: "Status",
      width: 120,
      render: (record: any) => {
        const status = record.status as SkinAnalysisStatus

        const statusMap: Record<
          SkinAnalysisStatus,
          { label: string; color: string }
        > = {
          PENDING: { label: "Pending", color: "yellow" },
          IN_PROGRESS: { label: "In Progress", color: "blue" },
          COMPLETED: { label: "Completed", color: "green" },
          CANCELLED: { label: "Cancelled", color: "red" },
        }

        const badge = statusMap[status] || { label: status, color: "gray" }

        return <Badge color={badge.color}>{badge.label}</Badge>
      },
    },
    { accessor: "skinType", title: "Skin Type" },
    { accessor: "skinTone", title: "Skin Tone" },
    { accessor: "perceivedAge", title: "Perceived Age" },
    { accessor: "eyeAge", title: "Eye Age" },
    { accessor: "createdAt", title: "Submitted On" },
    { accessor: "updatedAt", title: "Last updated" },
  ]

  return (
    <Card withBorder shadow='sm' my='sm'>
      <Title order={5} mb='sm'>
        Skin Analysis History
      </Title>

      {/* Desktop Table */}
      <Table.ScrollContainer className='hidden md:block' minWidth={800}>
        <Table stickyHeader highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              {columns.map((column) => (
                <Table.Th key={column.accessor}>{column.title}</Table.Th>
              ))}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {actualItems.map((item) => (
              <Table.Tr
                key={item.id}
                onClick={() => router.push(`/skin-analysis/${item.id}`)}
                className='cursor-pointer hover:bg-gray-50'
              >
                <Table.Td>
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt='Skin'
                      width={48}
                      height={48}
                      className='rounded object-cover'
                    />
                  ) : (
                    "-"
                  )}
                </Table.Td>
                <Table.Td>{item.customer?.firstName || "-"}</Table.Td>
                <Table.Td>
                  <StatusBadge status={item.status as SkinAnalysisStatus} />
                </Table.Td>
                <Table.Td>{item.skinType}</Table.Td>
                <Table.Td>{item.skinTone}</Table.Td>
                <Table.Td>{item.perceivedAge}</Table.Td>
                <Table.Td>{item.eyeAge}</Table.Td>
                <Table.Td>
                  {dayjs(item.createdAt).format("MMM D, YYYY")}
                </Table.Td>
                <Table.Td>
                  {item.updatedAt
                    ? dayjs(item.updatedAt).format("MMM D, YYYY")
                    : "-"}
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>

      {/* Mobile Cards */}
      <ResponseRender
        loading={isLoading}
        data={actualItems}
        render={(items) => (
          <div className='space-y-4 md:hidden'>
            {items.map((item) => (
              <div
                key={item.id}
                onClick={() => router.push(`/skin-analysis/${item.id}`)}
                className='cursor-pointer'
              >
                <Card withBorder shadow='sm'>
                  <div className='space-y-2'>
                    {item.imageUrl && (
                      <div className='relative w-full h-48'>
                        <Image
                          src={item.imageUrl}
                          alt='Skin'
                          fill
                          className='rounded object-cover'
                          sizes='(max-width: 768px) 100vw, 33vw'
                        />
                      </div>
                    )}
                    <div className='space-y-1'>
                      <p className='font-semibold'>
                        Customer: {item.customer?.firstName || "-"}
                      </p>
                      <p className='text-sm text-gray-700'>
                        Status:{" "}
                        <StatusBadge
                          status={item.status as SkinAnalysisStatus}
                        />
                      </p>
                      <p className='text-sm text-gray-700'>
                        Skin Type: {item.skinType}
                      </p>
                      <p className='text-sm text-gray-700'>
                        Skin Tone: {item.skinTone}
                      </p>
                      <p className='text-sm text-gray-700'>
                        Perceived Age: {item.perceivedAge}
                      </p>
                      <p className='text-sm text-gray-700'>
                        Eye Age: {item.eyeAge}
                      </p>
                      <p className='text-sm text-gray-700'>
                        Submitted On:{" "}
                        {dayjs(item.createdAt).format("MMM D, YYYY")}
                      </p>
                      <p className='text-sm text-gray-700'>
                        Completed On:{" "}
                        {item.updatedAt
                          ? dayjs(item.updatedAt).format("MMM D, YYYY")
                          : "-"}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        )}
        loader={<Skeleton height={100} />}
      />

      <Pagination
        mt='md'
        onChange={(page) => setPage(page.toString())}
        total={data?.data?.meta?.lastPage || 1}
        value={data?.data?.meta?.currentPage || 1}
      />
    </Card>
  )
}

export default SkinAnalysisHistoryTable
