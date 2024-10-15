import { usePagination } from "@/modules/common/hooks/usePagination"
import { Card, Pagination, Table, Title } from "@mantine/core"
import { useQueryState } from "nuqs"
import type { FC } from "react"
import useRewardTransactions from "../../queries/use-reward-transactions"

interface CustomerRewardTransactionsTableProps {}

const CustomerRewardTransactionsTable: FC<
  CustomerRewardTransactionsTableProps
> = ({}) => {
  const [page, setPage] = useQueryState("page")
  const { requestParams } = usePagination()
  const { data } = useRewardTransactions(requestParams())
  return (
    <Card withBorder shadow='sm' my='sm'>
      <Title order={5} mb='sm'>
        Reward Transactions Log
      </Title>
      <Table>
        <thead>
          <tr className='text-sm [&>th]:border font-medium [&>th]:px-2 [&>th]:py-1 [&>th]:text-left'>
            <th>Points</th>
            <th>Type</th>

            <th>Expires At</th>
            <th>Reason</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {data?.data?.data?.map((transaction) => (
            <tr
              className='text-sm [&>td]:px-2 [&>td]:border [&>td]:py-2 [&>td]:text-left'
              key={transaction.id}
            >
              <td>{transaction.points}</td>
              <td>{transaction.type}</td>

              <td>
                {transaction.expiresAt
                  ? new Date(transaction.expiresAt).toLocaleDateString(
                      "en-US",
                      {
                        month: "2-digit",
                        day: "2-digit",
                        year: "numeric",
                      }
                    )
                  : "-"}
              </td>
              <td>{transaction.reason}</td>
              <td>
                {new Date(transaction.createdAt).toLocaleDateString("en-US", {
                  month: "2-digit",
                  day: "2-digit",
                  year: "numeric",
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Pagination
        className='mt-3'
        onChange={(page) => {
          setPage(page.toString())
        }}
        total={data?.data?.meta?.lastPage || 1}
        value={data?.data?.meta?.currentPage || 1}
      />
    </Card>
  )
}

export default CustomerRewardTransactionsTable
