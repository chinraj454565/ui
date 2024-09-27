import type { FC } from "react"
import SignUpEmailForm from "../form/email/sign-up-email"

interface EmailSignUpTemplateProps {}

const EmailSignUpTemplate: FC<EmailSignUpTemplateProps> = () => {
  return (
    <>
      <div className='space-y-2 mb-2'>
        <p className='font-semibold text-sm'>Sign Up</p>
        <p className='text-sm font-medium max-w-[80%]'>
          Sign in or create an account to enjoy FREE shipping standard on all
          orders
        </p>
      </div>
      <SignUpEmailForm />
    </>
  )
}
export default EmailSignUpTemplate
