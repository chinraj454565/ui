import ResetPasswordTemplate from "@/modules/auth/reset-password/templates"

interface ResetPasswordPageProps {
  searchParams: Promise<{ token: string }>
}

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const sp = await searchParams
  return <ResetPasswordTemplate token={sp.token} />
}
