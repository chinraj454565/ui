import ResponseRender from "@/components/common/response-render";
import { cn } from "@/libs/cn";
import { usePagination } from "@/modules/common/hooks/usePagination";
import { Card, Pagination, Skeleton, Table, Title } from "@mantine/core";
import dayjs from "dayjs";
import { useQueryState } from "nuqs";
import type { FC } from "react";
import useRewardHistory from "../../queries/use-reward-history";

interface CustomerRewardTransactionsTableProps {}

const CustomerRewardTransactionsTable: FC<
  CustomerRewardTransactionsTableProps
> = ({}) => {
  const [page, setPage] = useQueryState("page");
  const { requestParams } = usePagination();
  const params = requestParams();
  const { data, isLoading, isError } = useRewardHistory(params);

  const fallbackTransaction = [
    {
      id: "demo-1",
      points: 100,
      reason: "Purchase of 'Hydrating Mask'",
      createdAt: "2023-11-05T00:00:00Z",
      type: "ADD",
    },
  ];
  const transactions = data?.data?.data || [];
  // const metadata = data?.data?.metadata;
  // const limit = metadata?.limit || params.limit || 20;
  // const totalPages = Math.max(1, Math.ceil((metadata?.total || 0) / limit));
  const metadata = data?.data?.metadata;
  const limit = metadata?.limit || params.limit || 20;
  const total = metadata?.total || 0;
  const currentPage = params.page || 1;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  const isEmpty = !isLoading && !transactions?.length;

  return (
    <div className="">
      <Title order={5} my="md" className="text-xl md:text-2xl lg:text-3xl">
        Your Points History
      </Title>
      <Card withBorder radius="lg" my="sm" className="">
        <Table.ScrollContainer minWidth={300}>
          <Table stickyHeader highlightOnHover className="text-primary">
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Date</Table.Th>
                <Table.Th>Type</Table.Th>
                <Table.Th>Description</Table.Th>
                <Table.Th>Expires</Table.Th>
                <Table.Th>Points</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {transactions?.map((transaction) => {
                const isEarn = transaction.entryType === "earn";

                return (
                  <Table.Tr key={transaction.id}>
                    <Table.Td>
                      {dayjs(transaction.createdAt).format("YYYY-MM-DD")}
                    </Table.Td>

                    <Table.Td className="capitalize">
                      {transaction.entryType}
                    </Table.Td>

                    <Table.Td>
                      {transaction.reason ||
                        transaction.sourceType?.replaceAll("_", " ") ||
                        "-"}
                    </Table.Td>

                    <Table.Td>
                      {transaction.expiresAt
                        ? dayjs(transaction.expiresAt).format("YYYY-MM-DD")
                        : "-"}
                    </Table.Td>

                    <Table.Td>
                      {isEarn ? "+" : "-"}
                      {Math.abs(Math.ceil(transaction.points))}
                    </Table.Td>
                  </Table.Tr>
                );
              })}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>

        <Pagination
          mt="md"
          onChange={(page) => {
            setPage(page.toString());
          }}
          total={totalPages}
          value={currentPage}
        />
      </Card>
    </div>
  );
};

export default CustomerRewardTransactionsTable;
