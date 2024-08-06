import type { FC } from "react"
import SignInPhoneOtpForm from "../form/sign-in-phone-otp"

interface PhoneOtpTemplateProps {}

const PhoneOtpTemplate: FC<PhoneOtpTemplateProps> = () => {
  return (
    <>
      <div className='space-y-2 mb-2'>
        <p className='font-semibold text-sm'>OTP Verification</p>
        <p className='text-sm font-medium max-w-[80%]'>
          Enter otp received on 85478952545
        </p>
      </div>
      <SignInPhoneOtpForm />
    </>
  )
}

export default PhoneOtpTemplate
