import ResponseRender from "@/components/common/response-render"
import { cn } from "@/libs/cn"
import { usePagination } from "@/modules/common/hooks/usePagination"
import { Card, Pagination, Skeleton, Table, Title } from "@mantine/core"
import dayjs from "dayjs"
import { useQueryState } from "nuqs"
import type { FC } from "react"
import useRewardTransactions from "../../queries/use-reward-transactions"

interface CustomerRewardTransactionsTableProps {}

const CustomerRewardTransactionsTable: FC<
  CustomerRewardTransactionsTableProps
> = ({}) => {
  const [page, setPage] = useQueryState("page")
  const { requestParams } = usePagination()
  const { data, isLoading, isError } = useRewardTransactions(requestParams())

  const fallbackTransaction = [
    {
      id: "demo-1",
      points: 100,
      reason: "Purchase of 'Hydrating Mask'",
      createdAt: "2023-11-05T00:00:00Z",
      type: "ADD",
    },
  ]
  let transactions = data?.data?.data || fallbackTransaction

  const isEmpty = !isLoading && !transactions?.length

  return (
    <div className=''>
      <Title order={5} my='md' className='text-xl md:text-2xl lg:text-3xl'>
        Your Points History
      </Title>
      <Card withBorder shadow={undefined} radius='lg' my='sm' className=''>
        <Table.ScrollContainer minWidth={300}>
          <Table stickyHeader highlightOnHover className='text-primary'>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Date</Table.Th>
                <Table.Th>Description</Table.Th>
                <Table.Th>Points</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {transactions?.map((transaction: any) => (
                <Table.Tr key={transaction.id}>
                  <Table.Td>
                    {dayjs(transaction.createdAt).format("YYYY-MM-DD")}
                  </Table.Td>
                  <Table.Td>{transaction.reason}</Table.Td>
                  <Table.Td>
                    {transaction.type === "ADD" ? "+" : "-"}
                    {Math.ceil(transaction.points)}
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>

        <Pagination
          mt='md'
          onChange={(page) => {
            setPage(page.toString())
          }}
          total={data?.data?.meta?.lastPage || 1}
          value={data?.data?.meta?.currentPage || 1}
        />
      </Card>
    </div>
  )
}

export default CustomerRewardTransactionsTable
