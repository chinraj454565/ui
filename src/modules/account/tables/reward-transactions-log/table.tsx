import { cn } from "@/libs/cn"
import { usePagination } from "@/modules/common/hooks/usePagination"
import { Card, Pagination, Table, Title } from "@mantine/core"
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
  const { data } = useRewardTransactions(requestParams())

  // Create responsive column definitions
  const columns = [
    { accessor: "points", title: "Points" },
    { accessor: "type", title: "Type" },
    { accessor: "expiresAt", title: "Expires At" },
    { accessor: "reason", title: "Reason" },
    { accessor: "date", title: "Date" },
  ]

  return (
    <Card withBorder shadow='sm' my='sm'>
      <Title order={5} mb='sm'>
        Reward Transactions Log
      </Title>
      <Table.ScrollContainer className='hidden md:block' minWidth={300}>
        <Table stickyHeader highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              {columns.map((column) => (
                <Table.Th key={column.accessor}>{column.title}</Table.Th>
              ))}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {data?.data?.data?.map((transaction) => (
              <Table.Tr key={transaction.id}>
                <Table.Td>{parseInt(transaction.points.toString())}</Table.Td>
                <Table.Td>{transaction.type}</Table.Td>
                <Table.Td>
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
                </Table.Td>
                <Table.Td>{transaction.reason}</Table.Td>
                <Table.Td>
                  {new Date(transaction.createdAt).toLocaleDateString("en-US", {
                    month: "2-digit",
                    day: "2-digit",
                    year: "numeric",
                  })}
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>

      <Table.ScrollContainer className='md:hidden' minWidth={300}>
        <Table stickyHeader highlightOnHover>
          <Table.Tbody>
            {data?.data?.data?.map((transaction) => (
              <Table.Tr key={transaction.id}>
                <Table.Td>
                  <p>
                    {transaction.type === "ADD" ? (
                      <span className='text-green-500'>+</span>
                    ) : (
                      <span className='text-red-500'>-</span>
                    )}
                    <span
                      className={cn("font-semibold", {
                        "text-green-500": transaction.type === "ADD",
                        "text-red-500": transaction.type === "REMOVE",
                      })}
                    >
                      {transaction.points}
                    </span>
                  </p>
                  <p>{transaction.reason}</p>
                  <p>
                    {transaction.expiresAt ? (
                      <span>
                        Expires:{" "}
                        {new Date(transaction.expiresAt).toLocaleDateString(
                          "en-US",
                          {
                            month: "2-digit",
                            day: "2-digit",
                            year: "numeric",
                          }
                        )}
                      </span>
                    ) : null}
                  </p>
                  <p className='text-gray-600'>
                    Received On:{" "}
                    {dayjs(transaction.createdAt).format("MMM D, YYYY")}
                  </p>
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
  )
}

export default CustomerRewardTransactionsTable
