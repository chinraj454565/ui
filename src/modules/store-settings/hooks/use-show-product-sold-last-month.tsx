import useSetting from "../queries/use-settings";

export const useShowProductSoldLastMonth = () => {
  const { data: settings } = useSetting({
    key: "show_product_sold_last_month",
  });

  const isEnabled = settings?.data?.data?.value === "true";

  return {
    isEnabled,
    isLoading: !settings,
  };
};
