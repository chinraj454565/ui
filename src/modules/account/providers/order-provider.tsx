"use client";

import { OrderResponse, OrderStatus } from "@/modules/types/order";
import { AxiosResponse } from "axios";
import { useQueryState } from "nuqs";
import { createContext, useContext, type FC } from "react";
import { useOrders } from "../queries/use-orders";

/**
 * Order list provider — wired to the new `GET /store/orders` contract.
 *
 * Accepted query params (per
 * https://api.instadost.com/reference#api/tag/store-orders):
 *   - page:   number
 *   - limit:  number
 *   - status: "pending_payment" | "confirmed" | "cancelled"
 *
 * Legacy `dateRange`, `startDate`, `endDate`, `search`, and
 * `status="all"` values are rejected by the API validator with a 400.
 * We keep `status` out of the request when the user wants "all
 * orders" (the only way the new API allows it).
 *
 * The response metadata shape also changed from `meta.{currentPage,
 * lastPage,total}` to `metadata.{total,limit,offset,hasMore}`. The
 * provider exposes both pageNumber and totalPages so consumers don't
 * need to do the offset math themselves.
 */

const VALID_STATUSES: readonly OrderStatus[] = [
  "pending_payment",
  "confirmed",
  "cancelled",
];

const isValidStatus = (value: string | null | undefined): value is OrderStatus =>
  !!value && (VALID_STATUSES as readonly string[]).includes(value);

/** Listing payload shape — what the API actually returns. */
interface OrdersListEnvelope {
  data: OrderResponse[] | null;
  message: string;
  statusCode: number;
  metadata?: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
}

interface OrderProviderContextProps {
  page: number;
  limit: number;
  status: OrderStatus | null;
  setStatus: (value: OrderStatus | "all") => void;
  setPage: (value: number) => void;

  ordersData: AxiosResponse<OrdersListEnvelope> | undefined;
  isOrdersLoading: boolean;
  totalCount: number;
  totalPages: number;
}

const OrderProviderContext = createContext<OrderProviderContextProps>({
  page: 1,
  limit: 10,
  status: null,
  setStatus: () => {},
  setPage: () => {},
  ordersData: undefined,
  isOrdersLoading: false,
  totalCount: 0,
  totalPages: 0,
});

interface OrderProviderProps {
  children: React.ReactNode;
}

const OrderProvider: FC<OrderProviderProps> = ({ children }) => {
  // URL state — keep as strings so nuqs round-trips cleanly, parse to
  // numbers/OrderStatus before handing to the API.
  const [pageRaw, setPageRaw] = useQueryState("page", { defaultValue: "1" });
  const [limitRaw] = useQueryState("limit", { defaultValue: "10" });
  const [statusRaw, setStatusRaw] = useQueryState("status", {
    defaultValue: "",
  });

  const page = Math.max(1, Number(pageRaw) || 1);
  const limit = Math.max(1, Number(limitRaw) || 10);
  const status = isValidStatus(statusRaw) ? statusRaw : null;

  const { data: ordersData, isLoading: isOrdersLoading } = useOrders({
    page,
    limit,
    status: status ?? undefined,
  });

  const envelope = ordersData?.data as OrdersListEnvelope | undefined;
  const totalCount = envelope?.metadata?.total ?? 0;
  const effectiveLimit = envelope?.metadata?.limit ?? limit;
  const totalPages =
    totalCount > 0 && effectiveLimit > 0
      ? Math.ceil(totalCount / effectiveLimit)
      : 0;

  const setStatus = (value: OrderStatus | "all") => {
    // The provider treats "all" (no filter) as the empty string in the
    // URL — that's what the previous UI used and what nuqs's
    // defaultValue expects. The API call drops it automatically.
    setStatusRaw(value === "all" ? "" : value);
    // Reset to page 1 whenever the filter changes so the user doesn't
    // land on an out-of-range page.
    setPageRaw("1");
  };

  const setPage = (value: number) => {
    setPageRaw(String(value));
  };

  return (
    <OrderProviderContext.Provider
      value={{
        page,
        limit,
        status,
        setStatus,
        setPage,
        ordersData: ordersData as AxiosResponse<OrdersListEnvelope> | undefined,
        isOrdersLoading,
        totalCount,
        totalPages,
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
