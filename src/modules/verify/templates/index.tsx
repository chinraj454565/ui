"use client"
import { useSession } from "@/modules/auth/queries/use-session"
import { Button, Card, Skeleton, Text } from "@mantine/core"
import { redirect } from "next/navigation"
import type { FC } from "react"
import { useResendVerification } from "../mutations/use-resend-verification"

interface VerifyEmailTemplateProps {}

const VerifyEmailTemplate: FC<VerifyEmailTemplateProps> = ({}) => {
  const { isLoading, customer } = useSession()
  const resendMutation = useResendVerification()
  if (isLoading) {
    return (
      <Card withBorder className='max-w-md space-y-3 mx-auto my-10'>
        <Card.Section withBorder p='md'>
          <Text>
            <Skeleton width='50%' height={20} />
          </Text>
        </Card.Section>

        <Text pt='md'>
          <Skeleton width='80%' height={20} />
        </Text>

        <Text>
          <Skeleton width='70%' height={20} />
        </Text>

        <Skeleton height={36} />
      </Card>
    )
  }
  if (customer?.verifiedAt) {
    redirect("/")
  }
  return (
    <Card withBorder className='max-w-md space-y-3 mx-auto my-10'>
      <Card.Section withBorder p='md'>
        <Text>Verify your email</Text>
      </Card.Section>

      <Text pt='md'>
        We have sent you a verification email to your email address.
      </Text>

      <Text>Click the link in the email to verify your account.</Text>

      <Button
        loading={resendMutation.isPending}
        onClick={() => resendMutation.mutate()}
      >
        Resend verification email
      </Button>
    </Card>
  )
}

export default VerifyEmailTemplate
