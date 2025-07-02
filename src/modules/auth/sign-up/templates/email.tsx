'use client'

import { Divider } from "@mantine/core"
import { useEffect, useState, type FC } from "react"
import SocialLogin from "../../components/social-login"
import SignUpEmailForm from "../form/email/sign-up-email"
import { kyApi } from "@/api/ky-api"

import { useStoreSetting } from "@/providers/store-setting-provider"

interface EmailSignUpTemplateProps {}

const EmailSignUpTemplate: FC<EmailSignUpTemplateProps> = () => {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowContent(true)
    }, 500)

    return () => clearTimeout(timeout)
  }, [])
const { title } = useStoreSetting()

  return (
    <div
      className={`transition-opacity duration-700 ${
        showContent ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className='space-y-2 mb-2'>
        <p className='font-semibold text-sm'>Sign Up</p>
        <p className='text-sm font-medium max-w-[80%]'>
          Sign in or create an account to enjoy FREE shipping standard on all
          orders
        </p>
      </div>

      <SocialLogin />
      <Divider my='md' label='Or Continue With' labelPosition='center' />

      <SignUpEmailForm storeTitle={title} />
    </div>
  )
}

export default EmailSignUpTemplate
