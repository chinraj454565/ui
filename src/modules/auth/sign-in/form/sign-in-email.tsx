import FloatingInput from "@/components/common/floating-input"
import {
  Anchor,
  Button,
  Checkbox,
  Divider,
  PasswordInput,
  Popover,
  Text,
  TextInput,
} from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { ImInfo } from "react-icons/im"

interface SignInEmailFormProps {}

const SignInEmailForm: FC<SignInEmailFormProps> = () => {
  return (
    <form className='flex flex-col gap-4'>
      <div className='flex flex-col gap-2'>
        <FloatingInput
          label='Email'
          placeholder='Email'
          renderInput={(props) => <TextInput {...props} />}
        />
        <FloatingInput
          label='Password'
          placeholder='Password'
          renderInput={({ ...props }) => <PasswordInput {...props} />}
        />
      </div>
      <div className='flex items-center gap-2 justify-between'>
        <div className='flex items-center gap-1'>
          <Checkbox
            classNames={{
              label: "font-semibold",
            }}
            label='Keep me signed in'
          />
          <Popover width={300} position='bottom' withArrow shadow='md'>
            <Popover.Target>
              <button type='button'>
                <ImInfo />
              </button>
            </Popover.Target>
            <Popover.Dropdown
              classNames={{
                dropdown: "bg-primary text-white border-primary",
                arrow: "bg-primary border-primary",
              }}
            >
              <Text size='xs'>
                Selecting this option means you won&apos;t have to sign in as
                often on this device. For your security, we recommended only
                doing this on your personal devices
              </Text>
            </Popover.Dropdown>
          </Popover>
        </div>
        <Anchor
          component={Link}
          href='#'
          className='text-sm font-semibold text-primary'
        >
          Forgot password?
        </Anchor>
      </div>
      <div className='text-xs text-gray-500 max-w-[80%]'>
        By clicking &quot;Sign In&quot;, you (1) agree to the current version of
        our{" "}
        <Link
          className='text-primary uppercase font-semibold underline'
          href='#'
        >
          TERMS OF USE
        </Link>
        , and (2) have read Beauty Bran{" "}
        <Link
          className='text-primary uppercase font-semibold underline'
          href='#'
        >
          Privacy Policy
        </Link>
      </div>
      <div className='w-full'>
        <Button radius='xl' color='primary' className=' w-1/2'>
          Sign In
        </Button>
      </div>

      <Divider />
      <p className='text-sm font-bold'>New to Beauty Barn? </p>
      <div>
        <Button variant='outline' color='primary' radius='xl'>
          Create an account
        </Button>
      </div>
    </form>
  )
}

export default SignInEmailForm
