import { useEffect, useState, type FC } from "react"
import ForgotPasswordEmailForm from "../form/forgot-password-email"

interface EmailForgotPasswordTemplateProps {}

const EmailForgotPasswordTemplate: FC<
  EmailForgotPasswordTemplateProps
> = () => {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowContent(true)
    }, 500)

    return () => clearTimeout(timeout)
  }, [])

  return (
    <div
      className={`transition-opacity duration-700 ${
        showContent ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className='space-y-2 mb-2'>
        <p className='font-semibold text-sm'>Forgot Password</p>
        <p className='text-sm font-medium max-w-[80%]'>
          To have your password reset, enter your email address below. We will
          then send an email containing a link to reset your password.
        </p>
      </div>

      <ForgotPasswordEmailForm />
    </div>
  )
}

export default EmailForgotPasswordTemplate
