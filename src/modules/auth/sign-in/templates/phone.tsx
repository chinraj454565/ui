import type { FC } from "react"
import SignInPhoneForm from "../form/sign-in-phone"

interface PhoneSignInTemplateProps {}

const PhoneSignInTemplate: FC<PhoneSignInTemplateProps> = () => {
  return (
    <>
      <div className='space-y-2 mb-2'>
        <p className='font-semibold text-sm'>Sign In or Sign Up</p>
        <p className='text-sm font-medium max-w-[80%]'>
          Get started and grab best offers on top brands.
        </p>
      </div>
      <SignInPhoneForm />
    </>
  )
}

export default PhoneSignInTemplate
