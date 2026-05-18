import type { Metadata } from "next";

import { ShopPreferencesStep } from "@/modules/vendor-signupflow/template/ShopPreferencesStep";

export const metadata: Metadata = {
  title: "Shop Preferences",
};

export default function ShopSetupPage() {
  return <ShopPreferencesStep />;
}
