import type { Metadata } from "next";

import { WelcomeScreen } from "@/modules/vendor-signupflow/template/WelcomeScreen";

export const metadata: Metadata = {
  title: "Welcome",
};

export default function WelcomePage() {
  return <WelcomeScreen />;
}
