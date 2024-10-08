import { IApiError } from "@/api/types"
import { populateError } from "@/modules/core/lib/error"
import { Button } from "@mantine/core"
import type { FC } from "react"
import { useForm } from "react-hook-form"
import { TextInput } from "react-hook-form-mantine"
import { z } from "zod"
import { useApplyDiscounts } from "../mutations/use-apply-discounts"

const schema = z.object({
  code: z.string().min(1),
})

interface DiscountFormProps {}

const DiscountForm: FC<DiscountFormProps> = ({}) => {
  const form = useForm({
    defaultValues: {
      code: "",
    },
  })

  const applyDiscountMutation = useApplyDiscounts()

  const onSubmit = (data: z.infer<typeof schema>) => {
    applyDiscountMutation.mutate(data.code, {
      onError: (err) => {
        const e = err as IApiError
        populateError(form, e)
      },
    })
  }

  return (
    <form className='space-y-2' onSubmit={form.handleSubmit(onSubmit)}>
      <TextInput
        control={form.control}
        name='code'
        placeholder='Promo Code'
        type='text'
        className='flex-1'
      />
      <Button type='submit' color='primary' radius='xl'>
        Apply
      </Button>
    </form>
  )
}

export default DiscountForm
