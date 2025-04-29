import { Divider } from "@mantine/core"
import { useEffect, useState, type FC } from "react"
import SocialLogin from "../../components/social-login"
import SignInEmailForm from "../form/sign-in-email"

interface EmailSignInTemplateProps {}

const EmailSignInTemplate: FC<EmailSignInTemplateProps> = () => {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowContent(true)
    }, 500) // small delay for animation feel

    return () => clearTimeout(timeout)
  }, [])

  return (
    <div
      className={`transition-opacity duration-700 ${
        showContent ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Your SignIn Content */}
      <div className='space-y-2 mb-2'>
        <p className='font-semibold text-sm'>Sign In</p>
        <p className='text-sm font-medium max-w-[80%]'>
          Sign in or create an account to enjoy FREE shipping standard on all
          orders
        </p>
      </div>

      <SocialLogin />
      <Divider my='md' label='Or Continue With' labelPosition='center' />
      <SignInEmailForm />
    </div>
  )
}

export default EmailSignInTemplate
