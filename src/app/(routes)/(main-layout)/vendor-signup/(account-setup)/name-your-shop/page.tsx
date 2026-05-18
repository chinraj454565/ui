import type { Metadata } from "next";

import { NameYourShopStep } from "@/modules/vendor-signupflow/template/NameYourShopStep";

export const metadata: Metadata = {
  title: "Name Your Shop",
};

export default function NameYourShopPage() {
  return <NameYourShopStep />;
}
