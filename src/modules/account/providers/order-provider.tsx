"use client";
import { IApiResponse } from "@/api/types/index";
import { IOrder } from "@/modules/types/order";
import { AxiosResponse } from "axios";
import { useQueryState } from "nuqs";
import { createContext, useContext, type FC } from "react";
import {
  DateRange,
  FindAllOrderParams,
  OrderStatus,
  useOrders,
} from "../queries/use-orders";

interface OrderProviderProps {
  children: React.ReactNode;
}

interface OrderProviderContextProps extends FindAllOrderParams {
  ordersData: AxiosResponse<IApiResponse<IOrder[]>> | undefined;
  isOrdersLoading: boolean;
}

const OrderProviderContext = createContext<OrderProviderContextProps>({
  dateRange: "last-30-days",
  startDate: undefined,
  endDate: undefined,
  status: "all",
  page: "1",
  limit: "10",
  search: "",
  ordersData: undefined,
  isOrdersLoading: false,
});

const OrderProvider: FC<OrderProviderProps> = ({ children }) => {
  const [dateRange, setDateRange] = useQueryState("dateRange", {
    defaultValue: "last-30-days" as DateRange,
  });
  const [startDate, setStartDate] = useQueryState("startDate", {
    defaultValue: "",
  });
  const [endDate, setEndDate] = useQueryState("endDate", {
    defaultValue: "",
  });
  const [status, setStatus] = useQueryState("status", {
    defaultValue: "all" as OrderStatus,
  });
  const [page, setPage] = useQueryState("page", {
    defaultValue: "1",
  });
  const [limit, setLimit] = useQueryState("limit", {
    defaultValue: "10",
  });
  const [search, setSearch] = useQueryState("search", {
    defaultValue: "",
  });

  const { data: ordersData, isLoading: isOrdersLoading } = useOrders({
    dateRange: dateRange as DateRange,
    startDate,
    endDate,
    status: status as OrderStatus,
    page: page,
    limit: limit,
    search,
  });

  return (
    <OrderProviderContext.Provider
      value={{
        dateRange: dateRange as DateRange,
        startDate,
        endDate,
        status: status as OrderStatus,
        page: page,
        limit: limit,
        search,
        ordersData,
        isOrdersLoading,
      }}
    >
      {children}
    </OrderProviderContext.Provider>
  );
};

export const useOrderProvider = () => {
  const context = useContext(OrderProviderContext);
  if (!context) {
    throw new Error("useOrderProvider must be used within a OrderProvider");
  }
  return context;
};

export default OrderProvider;
