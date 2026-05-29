"use client";

import { Pagination, Tabs } from "@mantine/core";
import { useQueryState } from "nuqs";
import { type FC } from "react";
import { useOrderProvider } from "../providers/order-provider";
import OrderLists from "./orders/order-lists";

interface TabsPageProps {
  tab?: string;
}

/**
 * Tabs map to the new `OrderStatus` literal union:
 *   - "orders"      => no status filter (all orders)
 *   - "not_shipped" => "confirmed"      (placed, not yet delivered)
 *   - "cancelled"   => "cancelled"
 *   - "returns"     => returns live on a separate endpoint; the tab is
 *                      retained but doesn't filter the orders list.
 *
 * The legacy `status=all|buy-again|not-shipped|returns` values are
 * rejected by the new API validator with a 400.
 */
const TabsPage: FC<TabsPageProps> = ({ tab }) => {
  const { totalPages, page, setPage, setStatus } = useOrderProvider();
  const [currentTab, setCurrentTab] = useQueryState("tab", {
    shallow: true,
    defaultValue: tab ?? "orders",
  });

  const handleTabChange = (value: string | null) => {
    if (!value) return;
    setCurrentTab(value);
    if (value === "orders") {
      setStatus("all");
    } else if (value === "not_shipped") {
      setStatus("confirmed");
    } else if (value === "cancelled") {
      setStatus("cancelled");
    } else if (value === "returns") {
      // Returns aren't a filterable order status — clear the filter so
      // the list still shows; the returns workflow has its own page.
      setStatus("all");
    }
  };

  return (
    <>
      <Tabs className="mt-5" value={currentTab} onChange={handleTabChange}>
        <Tabs.List>
          <Tabs.Tab value="orders">Orders</Tabs.Tab>
          <Tabs.Tab value="not_shipped">Not Yet Shipped</Tabs.Tab>
          <Tabs.Tab value="cancelled">Cancelled Orders</Tabs.Tab>
          <Tabs.Tab value="returns">Return Orders</Tabs.Tab>
        </Tabs.List>
      </Tabs>
      <OrderLists />

      <Pagination
        className="mb-3 md:mb-0"
        total={totalPages}
        value={page}
        onChange={(p) => setPage(p)}
      />
    </>
  );
};

export default TabsPage;
