import { returnOrderClient } from "@/api/clients/return-order-client";
import useSetting from "@/modules/store-settings/queries/use-settings";
import { IReturnSettings } from "@/modules/types/order";
import { useQuery } from "@tanstack/react-query";

export const useReturnSettings = () => {
  // Use useSetting hook directly for the enabled field
  const { data: enabledData, isLoading: enabledLoading } = useSetting({
    key: "return_order_enabled",
  });

  // Fetch the rest of the return settings
  const {
    data: settingsResponse,
    isLoading: settingsLoading,
    error,
  } = useQuery({
    queryKey: ["return-settings"],
    queryFn: async () => {
      const response = await returnOrderClient.getReturnSettings();
      return response.data.data as IReturnSettings;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Parse the enabled value from useSetting
  const parseBoolean = (val: any): boolean => {
    if (val === null || val === undefined) return false;
    if (typeof val === "boolean") return val;
    if (typeof val === "string") {
      const trimmed = val.trim().toLowerCase();
      return trimmed === "true" || trimmed === "1";
    }
    if (typeof val === "number") return val === 1;
    return false;
  };

  // Get the enabled value from useSetting response
  const enabled = parseBoolean(enabledData?.data?.data?.value);

  // Combine both data sources
  const data = settingsResponse
    ? {
        ...settingsResponse,
        enabled, // Override with the value from useSetting
      }
    : undefined;

  return {
    data,
    isLoading: enabledLoading || settingsLoading,
    error,
  };
};
