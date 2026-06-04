import useSetting from "@/modules/store-settings/queries/use-settings"

export const useIsReviewModuleEnabled = () => {
  const { data: isReviewEnabled, isLoading: isLoadingReviewEnabled } =
    useSetting({
      key: "product_review_module_enable",
    })

  // The store-settings backend exposes settings by group, not by individual
  // key, so GET /store/settings/product_review_module_enable can 404 and
  // `value` stays undefined. Treat the module as enabled unless it has been
  // explicitly turned off ("false") so a missing/unreadable toggle doesn't
  // hide a working reviews feature.
  const value = isReviewEnabled?.data?.data?.value

  return {
    isEnabled: value !== "false",
    isLoading: isLoadingReviewEnabled,
  }
}
