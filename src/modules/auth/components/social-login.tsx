import { authClient } from "@/lib/auth-client"
import type { FC } from "react"
import { FaApple } from "react-icons/fa6"
import { FcGoogle } from "react-icons/fc"

const callbackURL = () =>
  typeof window === "undefined"
    ? "/"
    : `${window.location.pathname}${window.location.search}`

const SocialLogin: FC = () => {
  return (
    <div className='flex gap-4 justify-center'>
      <div
        className='cursor-pointer p-2 rounded-full hover:bg-gray-100 transition'
        onClick={() =>
          authClient.signIn.social({
            provider: "google",
            callbackURL: callbackURL(),
          })
        }
      >
        <FcGoogle className='text-4xl' />
      </div>

      <div
        className='cursor-pointer p-2 rounded-full hover:bg-gray-100 transition'
        onClick={() =>
          authClient.signIn.social({
            provider: "apple",
            callbackURL: callbackURL(),
          })
        }
      >
        <FaApple className='text-4xl text-black' />
      </div>
    </div>
  )
}

export default SocialLogin
