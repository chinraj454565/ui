import { useSession } from "@/modules/auth/queries/use-session"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@mantine/core"
import type { FC } from "react"
import { useForm } from "react-hook-form"
import { TextInput } from "react-hook-form-mantine"
import { useEmailUpdateMutation } from "../../mutations/use-email-update-mutation"
import { PhoneFormSchema, phoneFormSchema } from "./schema"
import { usePhoneUpdateMutation } from "../../mutations/use-phone-update-mutation"

interface PhoneFormProps {
  onSuccess?: () => void
}

const PhoneForm: FC<PhoneFormProps> = ({ onSuccess }) => {
  const { customer } = useSession()
  const form = useForm<PhoneFormSchema>({
    defaultValues: {
      phone: customer?.phone ?? "",
    },
    resolver: zodResolver(phoneFormSchema),
  })

  const phoneUpdateMutation = usePhoneUpdateMutation()

  const onSubmit = (data: PhoneFormSchema) => {
    phoneUpdateMutation.mutate(data, {
      onSuccess: () => {
        form.reset()
        onSuccess?.()
      },
    })
  }

  return (
    <form className='space-y-2' onSubmit={form.handleSubmit(onSubmit)}>
      <TextInput control={form.control} name='phone' label='Phone' />
      <Button type='submit' loading={phoneUpdateMutation.isPending}>
        Update
      </Button>
    </form>
  )
}

export default PhoneForm
