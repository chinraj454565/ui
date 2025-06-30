import { api } from "@/api"
import { IApiError } from "@/api/types"
import FloatingInput from "@/components/common/floating-input"
import { useTurnstile } from "@/modules/common/hooks/use-turnstile"
import { populateError } from "@/modules/core/lib/error"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Button,
  Checkbox,
  Divider,
  FocusTrap,
  Popover,
  Text,
} from "@mantine/core"
import { useMutation } from "@tanstack/react-query"
import Link from "next/link"
import { type FC } from "react"
import { useForm } from "react-hook-form"
import { PasswordInput, TextInput } from "react-hook-form-mantine"
import { ImInfo } from "react-icons/im"
import { toast } from "react-toastify"
import { useAuthModalStore } from "../../store"
import {
  SigninEmailFormSchema,
  signinEmailFormSchema,
} from "./schema/sign-in-email"

interface SignInEmailFormProps {
  storeTitle?: string
}

const SignInEmailForm: FC<SignInEmailFormProps> = ({ storeTitle }) => {
  const { setCurrentView } = useAuthModalStore()
  const { TurnstileComponent, isVerified: isTurnstileVerified } = useTurnstile()

  const form = useForm<SigninEmailFormSchema>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(signinEmailFormSchema),
  })

  const mutation = useMutation({
    mutationFn: (data: SigninEmailFormSchema) => api.auth.loginWithEmail(data),
    onSuccess: (response) => {
      // Check if this was an account recovery
      const wasDeleted = response.data?.data?.wasDeleted || false

      if (wasDeleted) {
        toast.success(
          "Your account has been successfully restored! Welcome back."
        )
      } else {
        toast.success("You're now logged in successfully.")
      }

      window.location.reload()
    },
    onError: (error: IApiError) => {
      // Check if the error is due to account being permanently deleted
      // if (error.response?.data?.code === "ACCOUNT_PERMANENTLY_DELETED") {
      //   toast.error(
      //     "This account has been permanently deleted and cannot be recovered."
      //   )
      // } else {
      populateError(form, error)
      // }
    },
  })

  const onSubmit = (data: SigninEmailFormSchema) => {
    if (!isTurnstileVerified) {
      toast.error("Please complete the verification")
      return
    }
    mutation.mutate(data)
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className='flex flex-col gap-4'
    >
      <FocusTrap>
        <div className='flex flex-col gap-2'>
          <FloatingInput
            label='Email'
            placeholder='Email'
            renderInput={(props) => (
              <TextInput
                autoFocus
                data-autofocus
                errorProps={"!text-xs !px-2"}
                name='email'
                control={form.control}
                {...props}
              />
            )}
          />
          <FloatingInput
            label='Password'
            placeholder='Password'
            renderInput={({ ...props }) => (
              <PasswordInput
                name='password'
                control={form.control}
                {...props}
              />
            )}
          />
        </div>
      </FocusTrap>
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
        <Button
          variant='subtle'
          onClick={() => setCurrentView("forgot-password-email")}
          color='primary'
          size='sm'
        >
          Forgot password?
        </Button>
      </div>
      <div className='text-xs text-gray-500 max-w-[80%]'>
        By clicking &quot;Sign In&quot;, you (1) agree to the current version of
        our{" "}
        <Link
          className='text-primary uppercase font-semibold underline'
          href='/terms-and-conditions'
        >
          TERMS OF USE
        </Link>
        , and (2) have read {storeTitle}
        <Link
          className='text-primary uppercase font-semibold underline'
          href='/privacy-policy'
        >
          Privacy Policy
        </Link>
      </div>
      {TurnstileComponent}

      <div className='w-full'>
        <Button
          loading={mutation.isPending}
          type='submit'
          radius='xl'
          color='primary'
          className=' w-1/2'
          disabled={!isTurnstileVerified}
        >
          Sign In
        </Button>
      </div>

      <Divider />
      <p className='text-sm font-bold'>
        New to {storeTitle}
      </p>
      <div>
        <Button
          variant='outline'
          onClick={() => setCurrentView("sign-up-email")}
          color='primary'
          radius='xl'
        >
          Create an account
        </Button>
      </div>
    </form>
  )
}

export default SignInEmailForm
