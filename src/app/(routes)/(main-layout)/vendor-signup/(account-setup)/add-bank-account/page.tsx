import type { Metadata } from "next";

import { AddBankAccountStep } from "@/modules/vendor-signupflow/template/AddBankAccountStep";

export const metadata: Metadata = {
  title: "Add Bank Account",
};

export default function AddBankAccountPage() {
  return <AddBankAccountStep />;
}
