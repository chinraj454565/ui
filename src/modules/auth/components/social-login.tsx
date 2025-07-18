import { api } from "@/api"
import type { FC } from "react"
import { FaApple } from "react-icons/fa6"
import { FcGoogle } from "react-icons/fc"

interface SocialLoginProps {}

const SocialLogin: FC<SocialLoginProps> = () => {
  return (
    <div className='flex gap-4 justify-center'>
      <div
        className='cursor-pointer p-2 rounded-full hover:bg-gray-100 transition'
        onClick={() => api.auth.loginWithGoogle()}
      >
        <FcGoogle className='text-4xl' />
      </div>

      <div
        className='cursor-pointer p-2 rounded-full hover:bg-gray-100 transition'
        onClick={() => api.auth.loginWithApple?.()}
      >
        <FaApple className='text-4xl text-black' />
      </div>
    </div>
  )
}

export default SocialLogin
