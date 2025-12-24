import { IApiError } from "@/api/types/index"
import { useTurnstile } from "@/modules/common/hooks/use-turnstile"
import { populateError } from "@/modules/core/lib/error"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@mantine/core"
import { useRouter } from "next/navigation"
import { type FC } from "react"
import { useForm } from "react-hook-form"
import { PasswordInput, TextInput } from "react-hook-form-mantine"
import { toast } from "react-toastify"
import { useResetPassword } from "../../mutations/use-reset-password"
import { resetPasswordSchema, type ResetPasswordSchema } from "./schema"

interface ResetPasswordFormProps {
  email: string
  token: string
}

const ResetPasswordForm: FC<ResetPasswordFormProps> = ({ email, token }) => {
  const router = useRouter()
  const form = useForm<ResetPasswordSchema>({
    defaultValues: {
      password: "",
      confirmPassword: "",
      email,
      token,
    },
    resolver: zodResolver(resetPasswordSchema),
  })

  const { mutate, isPending } = useResetPassword()

  const onSubmit = (data: ResetPasswordSchema) => {
    mutate(data, {
      onSuccess: () => {
        toast.success("Password reset successfully. Now you can sign in.")
        router.push("/?view=sign-in-email")
      },
      onError: (error) => {
        populateError(form, error as IApiError)
      },
    })
  }

  const { TurnstileComponent, isVerified } = useTurnstile()

  return (
    <form
      className='space-y-2'
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
    >
      <TextInput
        label='Email'
        control={form.control}
        name='email'
        placeholder='Email'
        disabled
      />
      <PasswordInput
        label='New Password'
        control={form.control}
        name='password'
        placeholder='New Password'
      />
      <PasswordInput
        label='Confirm New Password'
        control={form.control}
        name='confirmPassword'
        placeholder='Confirm New Password'
      />
      {TurnstileComponent}
      <Button
        type='submit'
        loading={isPending}
        fullWidth
        disabled={!isVerified}
      >
        Reset Password
      </Button>
    </form>
  )
}
export default ResetPasswordForm
