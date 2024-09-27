import type { FC } from "react"
import ForgotPasswordEmailForm from "../form/forgot-password-email"

interface EmailForgotPasswordTemplateProps {}

const EmailForgotPasswordTemplate: FC<
  EmailForgotPasswordTemplateProps
> = ({}) => {
  return (
    <>
      <div className='space-y-2 mb-2'>
        <p className='font-semibold text-sm'>Forgot Password</p>
        <p className='text-sm font-medium max-w-[80%]'>
          To have your password reset, enter your email address below. We will
          then send an email containing a link to reset your password.
        </p>
      </div>
      <ForgotPasswordEmailForm />
    </>
  )
}
export default EmailForgotPasswordTemplate
