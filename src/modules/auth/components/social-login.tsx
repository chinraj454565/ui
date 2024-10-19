import { api } from "@/api"
import { Button } from "@mantine/core"
import type { FC } from "react"
import { FaApple } from "react-icons/fa6"
import { FcGoogle } from "react-icons/fc"

interface SocialLoginProps {}

const SocialLogin: FC<SocialLoginProps> = () => {
  return (
    <>
      <Button
        fullWidth
        variant='default'
        radius='sm'
        my='sm'
        onClick={() => {
          api.auth.loginWithGoogle()
        }}
        leftSection={<FcGoogle />}
      >
        Sign In With Google
      </Button>
      <Button
        fullWidth
        variant='default'
        radius='sm'
        my='sm'
        onClick={() => {
          api.auth.loginWithApple()
        }}
        leftSection={<FaApple />}
      >
        Sign In With Apple
      </Button>
    </>
  )
}

export default SocialLogin
