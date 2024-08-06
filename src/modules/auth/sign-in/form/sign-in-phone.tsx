import FloatingInput from "@/components/common/floating-input"
import { Button, TextInput } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { FaApple } from "react-icons/fa"
import { FcGoogle } from "react-icons/fc"
import { useAuthModalStore } from "../../store"

interface SignInPhoneFormProps {}

const SignInPhoneForm: FC<SignInPhoneFormProps> = () => {
  const { setCurrentView } = useAuthModalStore()
  return (
    <form className='space-y-4'>
      <div className='flex flex-col gap-4'>
        <FloatingInput
          label='Mobile Number'
          placeholder='Mobile Number'
          renderInput={(props) => <TextInput {...props} />}
        />

        <div>
          <Button
            className='w-56'
            size='md'
            type='submit'
            color='primary'
            radius='xl'
            onClick={() => setCurrentView("sign-in-otp")}
          >
            Get OTP
          </Button>
        </div>
      </div>
      <div className='flex flex-col gap-4'>
        <Button
          type='button'
          variant='default'
          size='md'
          classNames={{
            label: "w-full",
          }}
        >
          <div className='flex items-center w-full justify-between'>
            <span>Continue with Google</span>
            <FcGoogle size={24} />
          </div>
        </Button>
        <Button
          type='button'
          variant='default'
          size='md'
          classNames={{
            label: "w-full",
          }}
        >
          <div className='flex items-center w-full justify-between'>
            <span>Continue with Apple</span>
            <FaApple size={24} />
          </div>
        </Button>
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

export default SignInPhoneForm
