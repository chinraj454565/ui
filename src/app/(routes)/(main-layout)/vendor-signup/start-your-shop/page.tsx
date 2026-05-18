import type { Metadata } from "next";

import { StartYourShopCTA } from "@/modules/vendor-signupflow/template/StartYourShopCTA";

export const metadata: Metadata = {
  title: "Start Your Shop",
};

export default function StartYourShopPage() {
  return <StartYourShopCTA />;
}
