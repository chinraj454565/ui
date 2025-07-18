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
        variant='outline'
        className='border-gray-300 text-sm py-2'
        onClick={() => api.auth.loginWithGoogle()}
        leftSection={<FcGoogle className='text-xl' />}
      >
        Google
      </Button>

      <Button
        fullWidth
        variant='outline'
        className='border-gray-300 text-sm py-2'
        onClick={() => api.auth.loginWithApple?.()} // updated to Apple
        leftSection={<FaApple className='text-black text-xl' />}
      >
        Apple
      </Button>
    </>
  )
}

export default SocialLogin
