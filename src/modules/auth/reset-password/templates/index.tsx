"use client"

import { Card, Text } from "@mantine/core"
import type { FC } from "react"
import ResetPasswordForm from "../form/form"

interface ResetPasswordTemplateProps {
  token: string
}

const ResetPasswordTemplate: FC<ResetPasswordTemplateProps> = ({ token }) => {
  return (
    <Card className='w-full max-w-md mx-auto' withBorder my='lg'>
      <Card.Section py='sm' px='md' withBorder>
        <Text>Reset Password</Text>
      </Card.Section>
      <ResetPasswordForm token={token} />
    </Card>
  )
}
export default ResetPasswordTemplate
