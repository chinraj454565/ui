import useSetting from "@/modules/store-settings/queries/use-settings";

// export const useRewardModuleSettings = () => {
//   return useQuery({
//     queryKey: ["reward-module-settings"],
//     queryFn: async () => {
//       const response = await api.storeSetting.rewardingModule()
//       return response.data
//     },
//     staleTime: 5 * 60 * 1000, // 5 minutes
//   })
// }

export const useIsRewardModuleEnabled = () => {
  const { data: settings } = useSetting({
    key: "rewarding_module_enable",
  });

  const isEnabled = settings?.data?.data?.value === "true";

  return {
    isEnabled,
    isLoading: !settings,
  };
};

export const useIsRewardRedeemingModuleEnabled = () => {
  const { data: settings } = useSetting({
    key: "rewarding_module_enable_redeeming",
  });

  const isEnabled = settings?.data?.data?.value === "true";

  return {
    isEnabled,
    isLoading: !settings,
  };
};
