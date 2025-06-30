import { Divider } from "@mantine/core"
import { useEffect, useState, type FC } from "react"
import SocialLogin from "../../components/social-login"
import SignInEmailForm from "../form/sign-in-email"
import { kyApi } from "@/api/ky-api"

interface EmailSignInTemplateProps {}

const EmailSignInTemplate: FC<EmailSignInTemplateProps> = () => {
  const [showContent, setShowContent] = useState(false)
  const [storeTitle, setStoreTitle] = useState("")

  useEffect(() => {
    const timeout = setTimeout(() => setShowContent(true), 500)
    return () => clearTimeout(timeout)
  }, [])

  // useEffect(() => {
  //   const fetchSettings = async () => {
  //     try {
  //       const response = await kyApi.storeSetting.storeSettings()
  //       const title = response?.data?.find((s) => s.key === "title")
  //         ?.value as string
  //       setStoreTitle(title)
  //     } catch (err) {
  //       console.error("Failed to fetch store title", err)
  //     }
  //   }

  //   fetchSettings()
  // }, [])

  return (
    <div
      className={`transition-opacity duration-700 ${
        showContent ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className='space-y-2 mb-2'>
        <p className='font-semibold text-sm'>Sign In</p>
        <p className='text-sm font-medium max-w-[80%]'>
          Sign in or create an account to enjoy FREE shipping standard on all
          orders
        </p>
      </div>

      <SocialLogin />
      <Divider my='md' label='Or Continue With' labelPosition='center' />
      <SignInEmailForm storeTitle={storeTitle} />
    </div>
  )
}

export default EmailSignInTemplate
