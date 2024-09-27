import { api } from "@/api"
import { Button } from "@mantine/core"
import type { FC } from "react"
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
    </>
  )
}

export default SocialLogin
