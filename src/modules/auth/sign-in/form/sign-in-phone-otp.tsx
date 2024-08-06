import { Button, PinInput } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"

interface SignInPhoneOtpFormProps {}

const SignInPhoneOtpForm: FC<SignInPhoneOtpFormProps> = () => {
  return (
    <form className='space-y-3'>
      <div className='flex justify-center mt-10'>
        <div className='flex flex-col'>
          <PinInput variant='filled' size='lg' length={6} />
          <p className='text-xs flex items-center gap-1 self-end mt-2'>
            Resend OTP on{" "}
            <Button variant='outline' size='compact-xs'>
              SMS
            </Button>
          </p>
        </div>
      </div>
      <p className='uppercase text-sm font-medium text-center pt-5 pb-10'>
        Not a user?{" "}
        <Link href='/sign-up' className='text-primary underline'>
          Create an account
        </Link>
      </p>
    </form>
  )
}

export default SignInPhoneOtpForm
