import { useRouter } from "next/navigation"
import Image from "next/image"
import { useQueryState } from "nuqs"
import { Badge, Card, Pagination, Skeleton, Table, Title } from "@mantine/core"
import type { FC } from "react"

import useSkinAnalysis from "../../queries/use-skinAnalysis"
import ResponseRender from "@/components/common/response-render"
import { usePagination } from "@/modules/common/hooks/usePagination"
import { SkinAnalysisStatus } from "@/modules/types/skinAnalysis"

interface SkinAnalysisHistoryTableProps {}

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

  const allItems = data?.data?.data || []
  const completedItems = allItems.filter((item) => item.status === "COMPLETED")

  const columns = [
    { accessor: "image", title: "Image" },
    { accessor: "skinType", title: "Skin Type" },
    { accessor: "skinTone", title: "Skin Tone" },
    { accessor: "perceivedAge", title: "Perceived Age" },
    { accessor: "eyeAge", title: "Eye Age" },
  ]

  const EmptyState = ({
    title,
    description,
    showButton = false,
  }: {
    title: string
    description: string
    showButton?: boolean
  }) => (
    <div className='flex flex-col items-center justify-center py-12 space-y-4 text-center'>
      <p className='text-lg font-medium text-gray-700'>{title}</p>
      <p className='text-sm text-gray-500'>{description}</p>
      {showButton && (
        <button
          onClick={() => router.push("/skin-analysis")}
          className='inline-flex items-center gap-2 rounded bg-pink-600 px-4 py-2 text-white hover:bg-pink-700 transition'
        >
          Start Skin Analysis
        </button>
      )}
    </div>
  )

  return (
    <Card withBorder shadow='sm' my='sm'>
      <Title order={5} mb='sm'>
        Skin Analysis History
      </Title>

      {!isLoading && allItems.length === 0 ? (
        <EmptyState
          title='No skin analysis found'
          description='Start your personalized skin analysis to get insights and product recommendations.'
          showButton
        />
      ) : !isLoading && completedItems.length === 0 ? (
        <EmptyState
          title='Your skin analysis is being reviewed'
          description="Once it's complete, the results will appear here. You can check back later for updates."
          showButton
        />
      ) : (
        <>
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
                {completedItems.map((item) => (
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

                    <Table.Td>{item.skinType}</Table.Td>
                    <Table.Td>{item.skinTone}</Table.Td>
                    <Table.Td>{item.perceivedAge}</Table.Td>
                    <Table.Td>{item.eyeAge}</Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>

          <Pagination
            mt='md'
            onChange={(page) => setPage(page.toString())}
            total={data?.data?.meta?.lastPage || 1}
            value={data?.data?.meta?.currentPage || 1}
          />
        </>
      )}

      {/* Mobile Cards */}
      <ResponseRender
        loading={isLoading}
        data={completedItems}
        render={(items) =>
          items.length === 0 ? null : (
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
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          )
        }
        loader={<Skeleton height={100} />}
      />
    </Card>
  )
}

export default SkinAnalysisHistoryTable
