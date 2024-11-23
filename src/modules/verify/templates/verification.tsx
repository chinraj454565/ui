"use client"
import {
  Card,
  Center,
  LoadingOverlay,
  rem,
  Stack,
  Text,
  ThemeIcon,
} from "@mantine/core"
import { jwtDecode } from "jwt-decode"
import type { FC } from "react"
import { useEffect } from "react"
import { TbCheck, TbX } from "react-icons/tb"
import { useVerifyEmail } from "../mutations/use-verify-email"

interface VerificationMailTemplateProps {
  code: string
}

const VerificationMailTemplate: FC<VerificationMailTemplateProps> = ({
  code,
}) => {
  const { mutate, isPending, isSuccess, isError } = useVerifyEmail()

  useEffect(() => {
    const decoded = jwtDecode<{ email: string }>(code)
    mutate({ email: decoded.email, token: code })
  }, [code, mutate])

  return (
    <Card
      shadow='sm'
      padding='xl'
      radius='md'
      mb={"sm"}
      withBorder
      maw={400}
      mx='auto'
    >
      <Card.Section withBorder inheritPadding py='xs'>
        <Text ta='center' fz='lg' fw={500}>
          Email Verification
        </Text>
      </Card.Section>

      <Stack mt='xl' mb='xl'>
        <Center style={{ position: "relative", minHeight: "150px" }}>
          <LoadingOverlay
            visible={isPending}
            zIndex={1000}
            overlayProps={{ radius: "sm", blur: 2 }}
          />

          {isSuccess && (
            <ThemeIcon size={80} radius={100} color='teal'>
              <TbCheck style={{ width: rem(50), height: rem(50) }} />
            </ThemeIcon>
          )}

          {isError && (
            <ThemeIcon size={80} radius={100} color='red'>
              <TbX style={{ width: rem(50), height: rem(50) }} />
            </ThemeIcon>
          )}
        </Center>
      </Stack>

      <Card.Section withBorder inheritPadding py='xs'>
        <Text c={isError ? "red" : "dimmed"} ta='center'>
          {isPending && "Verifying your email..."}
          {isSuccess && "Email verified successfully!"}
          {isError && "Failed to verify email. Please try again."}
        </Text>
      </Card.Section>
    </Card>
  )
}

export default VerificationMailTemplate
