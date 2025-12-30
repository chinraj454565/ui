import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";

export type DateRange =
  | "today"
  | "last-week"
  | "last-15-days"
  | "last-30-days"
  | "last-60-days"
  | "last-90-days"
  | "2024"
  | "2023"
  | "2022"
  | "2021"
  | "custom";

export type OrderStatus =
  | "all"
  | "buy-again"
  | "not-shipped"
  | "cancelled"
  | "delivered"
  | "processing"
  | "returns";

export interface FindAllOrderParams {
  dateRange?: DateRange;
  startDate?: string;
  endDate?: string;
  status?: OrderStatus;
  page?: string;
  limit?: string;
  search?: string;
}

export const useOrders = (params: FindAllOrderParams) => {
  return useQuery({
    queryKey: ["orders", params],
    queryFn: () => api.order.getAll(params),
  });
};
