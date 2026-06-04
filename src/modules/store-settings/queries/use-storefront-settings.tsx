import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";

export const useStorefrontSettings = () => {
  return useQuery({
    queryKey: ["storefront-settings"],
    queryFn: () => api.storeSetting.publicSettings(),
  });
};

export const useStorefrontSettingsGroup = (group: string) => {
  return useQuery({
    queryKey: ["storefront-settings", group],
    queryFn: () => api.storeSetting.publicSettingsGroup(group),
    enabled: !!group,
  });
};

export const useStorefrontSettingValue = (group: string, key: string) => {
  return useQuery({
    queryKey: ["storefront-settings", group, key],
    queryFn: () => api.storeSetting.publicSettingValue(group, key),
    enabled: !!group && !!key,
  });
};
