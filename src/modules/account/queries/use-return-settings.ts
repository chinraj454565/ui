import useSetting from "@/modules/store-settings/queries/use-settings";

/**
 * NOTE — disabled during the order-API migration.
 *
 * The legacy `GET /store/returns/settings` endpoint is gone. Return
 * policy is now per-vendor and exposed on
 * `GET /store/orders/:id/returns/eligibility` as `policyText`,
 * `windowExpiresAt`, and `eligibleReasons[]`. Callers that need that
 * data should switch to `useReturnEligibility(orderId)`.
 *
 * The only piece of legacy state still served by `store_setting` is the
 * global "returns enabled" toggle (`return_order_enabled`), so this hook
 * keeps that around as a flag for the UI to gate the return-CTA visibility
 * without depending on an order being loaded first.
 */

interface LegacyReturnSettingsStub {
  /** Toggle from the `return_order_enabled` store setting. */
  enabled: boolean;
  /** @deprecated supplied per-vendor via the eligibility endpoint. */
  policyLink?: string;
  /** @deprecated supplied per-vendor via the eligibility endpoint. */
  allowReturnDays?: number;
  /** @deprecated supplied per-vendor via the eligibility endpoint. */
  allowReturnDaysFrom?: "order_date" | "delivery_date";
  /** @deprecated supplied per-vendor via the eligibility endpoint. */
  reasons?: string[];
}

const parseBoolean = (val: unknown): boolean => {
  if (val === null || val === undefined) return false;
  if (typeof val === "boolean") return val;
  if (typeof val === "string") {
    const trimmed = val.trim().toLowerCase();
    return trimmed === "true" || trimmed === "1";
  }
  if (typeof val === "number") return val === 1;
  return false;
};

export const useReturnSettings = () => {
  const { data: enabledData, isLoading, error } = useSetting({
    key: "return_order_enabled",
  });

  const enabled = parseBoolean(
    (enabledData?.data?.data as { value?: unknown } | undefined)?.value,
  );

  const data: LegacyReturnSettingsStub | undefined = enabledData
    ? { enabled }
    : undefined;

  return {
    data,
    isLoading,
    error,
  };
};

/* -------------------------------------------------------------- *
 * Legacy implementation (pre-migration).                          *
 * -------------------------------------------------------------- */

// import { returnOrderClient } from "@/api/clients/ReturnOrderClient";
// import { IReturnSettings } from "@/modules/types/order";
// import { useQuery } from "@tanstack/react-query";
//
// export const useReturnSettingsLegacy = () => {
//   const { data: enabledData, isLoading: enabledLoading } = useSetting({
//     key: "return_order_enabled",
//   });
//
//   const { data: settingsResponse, isLoading: settingsLoading, error } = useQuery({
//     queryKey: ["return-settings"],
//     queryFn: async () => {
//       const response = await returnOrderClient.getReturnSettings();
//       return response.data.data as IReturnSettings;
//     },
//     staleTime: 5 * 60 * 1000,
//   });
//
//   const enabled = parseBoolean(enabledData?.data?.data?.value);
//
//   const data = settingsResponse
//     ? { ...settingsResponse, enabled }
//     : undefined;
//
//   return { data, isLoading: enabledLoading || settingsLoading, error };
// };
