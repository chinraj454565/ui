import { authClient } from "@/lib/auth-client"
import { useTurnstile } from "@/modules/common/hooks/use-turnstile"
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
import { useForm } from "react-hook-form"
import { PasswordInput, TextInput } from "react-hook-form-mantine"
import { ImInfo } from "react-icons/im"
import { toast } from "react-toastify"
import { useAuthModalStore } from "../../store"
import {
  SigninEmailFormSchema,
  signinEmailFormSchema,
} from "./schema/sign-in-email"

import Image from "next/image"
import { useStoreSetting } from "@/providers/store-setting-provider"
import OImage from "@/modules/common/components/o-image"
import { set } from "date-fns"

export default function SignInEmailForm({
  storeTitle,
}: {
  storeTitle?: string
}) {
  const { setCurrentView, setIsModalOpened } = useAuthModalStore()
  const { TurnstileComponent, isVerified: isTurnstileVerified } = useTurnstile()

  const { title, logo } = useStoreSetting()

  const form = useForm<SigninEmailFormSchema>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(signinEmailFormSchema),
  })

  const mutation = useMutation({
    mutationFn: async (data: SigninEmailFormSchema) => {
      const { error } = await authClient.signIn.email({
        email: data.email,
        password: data.password,
      })
      if (error) throw error
    },
    onSuccess: () => {
      toast.success("You're now logged in successfully.")
      setIsModalOpened(false)
    },
    onError: (error: { message?: string }) => {
      toast.error(error?.message ?? "Failed to sign in. Please try again.")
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
      className='flex flex-col items-center gap-4 text-center md:px-6 px-2 md:py-4 py-1'
    >
      {/* Logo and title */}
      <OImage
        src={logo || "/logo.png"}
        alt={title}
        className='max-w-[120px] md:max-w-[200px] object-contain max-h-[50px]'
        width={200}
        height={100}
      />
      <h2 className='text-lg font-semibold'>Login</h2>
      <p className='text-sm text-gray-600 mb-0 md:mb-2'>
        Enter your details to continue.
      </p>

      <FocusTrap>
        <div className='w-full flex flex-col gap-2'>
          <TextInput
            name='email'
            control={form.control}
            placeholder='Email'
            errorProps={{ className: "!text-xs !px-2" }}
            withAsterisk
          />
          <PasswordInput
            name='password'
            control={form.control}
            placeholder='Password'
          />
        </div>
      </FocusTrap>

      <div className='w-full flex items-center justify-between text-sm'>
        <label className='flex items-center gap-2'>
          <Checkbox size='xs' />
          <span className='font-medium whitespace-nowrap'>Remember me</span>
          <Popover width={250} position='bottom' withArrow shadow='md'>
            <Popover.Target>
              <button type='button'>
                <ImInfo className='text-xs' />
              </button>
            </Popover.Target>
            <Popover.Dropdown className='bg-primary text-white text-xs border-primary'>
              Selecting this option means you won’t have to sign in as often.
              Use only on personal devices.
            </Popover.Dropdown>
          </Popover>
        </label>
        <button
          type='button'
          onClick={() => setCurrentView("forgot-password-email")}
          className='text-red-700 font-semibold'
        >
          Forgot password?
        </button>
      </div>

      {/* Turnstile */}
      <div className=''>{TurnstileComponent}</div>

      {/* Submit */}
      <Button
        fullWidth
        size='md'
        radius='sm'
        loading={mutation.isPending}
        disabled={!isTurnstileVerified}
        type='submit'
        className='bg-[#7d2239] text-white hover:bg-[#6a1b31]'
      >
        Sign In
      </Button>
    </form>
  )
}
