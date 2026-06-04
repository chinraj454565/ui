import useSetting from "@/modules/store-settings/queries/use-settings";

export const useIsReviewModuleEnabled = () => {
  const { data: isReviewEnabled, isLoading: isLoadingReviewEnabled } =
    useSetting({
      key: "product_review_module_enable",
    });

  return {
    isEnabled: isReviewEnabled?.data?.data?.value === "true",
    isLoading: isLoadingReviewEnabled,
  };
};
