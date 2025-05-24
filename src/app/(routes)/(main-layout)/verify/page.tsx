import VerifyEmailTemplate from "@/modules/verify/templates"
import type { FC } from "react"
// import { Metadata } from "next"
// export const metadata: Metadata = {
//   title: "Verify",
// }


interface VerifyEmailPageProps {}

const VerifyEmailPage: FC<VerifyEmailPageProps> = ({}) => {
  return <VerifyEmailTemplate />
}

export default VerifyEmailPage
