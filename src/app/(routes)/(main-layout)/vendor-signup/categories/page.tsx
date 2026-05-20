import type { Metadata } from "next";

import { CategoriesSelect } from "@/modules/vendor-signupflow/template/CategoriesSelect";

export const metadata: Metadata = {
  title: "Categories",
};

export default function CategoriesPage() {
  return <CategoriesSelect />;
}
