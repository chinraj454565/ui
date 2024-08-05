import type { FC } from "react"
import SignInEmailForm from "../form/sign-in-email"

interface EmailSignInTemplateProps {}

const EmailSignInTemplate: FC<EmailSignInTemplateProps> = () => {
  return (
    <>
      <div className='space-y-2 mb-2'>
        <p className='font-semibold text-sm'>Sign In</p>
        <p className='text-sm font-medium max-w-[80%]'>
          Sign in or create an account to enjoy FREE shipping standard on all
          orders
        </p>
      </div>
      <SignInEmailForm />
    </>
  )
}

export default EmailSignInTemplate
