import { Divider } from "@mantine/core"
import { useEffect, useState, type FC } from "react"
import SocialLogin from "../../components/social-login"
import SignInEmailForm from "../form/sign-in-email"
import { kyApi } from "@/api/ky-api"
import OImage from "@/modules/common/components/o-image"
import { useAuthModalStore } from "../../store"
import Link from "next/link"

interface EmailSignInTemplateProps {}

const EmailSignInTemplate: FC<EmailSignInTemplateProps> = () => {
  const [showContent, setShowContent] = useState(false)
  const [storeTitle, setStoreTitle] = useState("Beauty Barn")

  useEffect(() => {
    const timeout = setTimeout(() => setShowContent(true), 500)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <div
      className={`transition-opacity duration-700 ${
        showContent ? "opacity-100" : "opacity-0"
      }`}
    >
      <SignInEmailForm storeTitle={storeTitle} />

      <div className='my-4 text-center text-gray-500 text-sm'>
        Or login with
      </div>

      <SocialLogin />

      <div className='mt-4 text-center text-sm'>
        Don’t have an account?{" "}
        <button
          onClick={() =>
            useAuthModalStore.getState().setCurrentView("sign-up-email")
          }
          className='text-primary font-semibold'
        >
          Register
        </button>
      </div>

      <p className='text-xs text-gray-500 text-center mt-2 px-2'>
        By continuing, you agree to Beauty Barn’s{" "}
        <Link className='text-primary underline' href='/terms-and-conditions'>
          Terms of Use
        </Link>{" "}
        and{" "}
        <Link className='text-primary underline' href='/privacy-policy'>
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  )
}

export default EmailSignInTemplate
