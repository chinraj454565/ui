import { useSession } from "@/modules/auth/queries/use-session"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@mantine/core"
import type { FC } from "react"
import { useForm } from "react-hook-form"
import { TextInput } from "react-hook-form-mantine"
import { useProfileUpdateMutation } from "../../mutations/use-profile-update-mutation"
import { ProfileFormSchema, profileFormSchema } from "./schema"

interface ProfileFormProps {
  onSuccess?: () => void
}

const ProfileForm: FC<ProfileFormProps> = ({ onSuccess }) => {
  const { customer } = useSession()
  const form = useForm<ProfileFormSchema>({
    defaultValues: {
      firstName: customer?.firstName ?? "",
      lastName: customer?.lastName ?? "",
      middleName: customer?.middleName ?? "",
    },
    resolver: zodResolver(profileFormSchema),
  })

  const profileUpdateMutation = useProfileUpdateMutation()

  const onSubmit = (data: ProfileFormSchema) => {
    profileUpdateMutation.mutate(data, {
      onSuccess: () => {
        form.reset()
        onSuccess?.()
      },
    })
  }

  return (
    <form className='space-y-2' onSubmit={form.handleSubmit(onSubmit)}>
      <TextInput control={form.control} name='firstName' label='First Name' />
      <TextInput control={form.control} name='lastName' label='Last Name' />
      <TextInput control={form.control} name='middleName' label='Middle Name' />
      <Button type='submit' loading={profileUpdateMutation.isPending}>
        Update
      </Button>
    </form>
  )
}

export default ProfileForm
