import { IApiError } from "@/api/types"
import { useSession } from "@/modules/auth/queries/use-session"
import { populateError } from "@/modules/core/lib/error"
import { IAddress } from "@/modules/types/address"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@mantine/core"
import type { FC } from "react"
import { useForm } from "react-hook-form"
import { Checkbox, Select, TextInput } from "react-hook-form-mantine"
import states from "../../data/states.json"
import { useAddAddressMutation } from "../../mutations/use-add-address"
import { useUpdateAddressMutation } from "../../mutations/use-update-address"
import { addressFormSchema, AddressFormSchema } from "./schema"

interface AddressFormProps {
  onCancel?: () => void
  onSuccess?: (address: IAddress) => void
  address?: IAddress
}

const AddressForm: FC<AddressFormProps> = ({
  onCancel,
  address,
  onSuccess,
}) => {
  const { customer } = useSession()
  const form = useForm<AddressFormSchema>({
    defaultValues: {
      countryCode: address?.countryCode || "IN",
      firstName: address?.firstName || customer?.firstName || "",
      lastName: address?.lastName || customer?.lastName || "",
      phone: address?.phone || customer?.phone || "",
      street: address?.street || "",
      city: address?.city || "",
      state: address?.state || "",
      zipCode: address?.zipCode || "",
      isDefault: address?.isDefault || false,
    },
    resolver: zodResolver(addressFormSchema),
  })
  const createMutation = useAddAddressMutation()
  const updateMutation = useUpdateAddressMutation()

  const onSubmit = (data: AddressFormSchema) => {
    if (address) {
      updateMutation.mutate(
        { id: address.id, data },
        {
          onSuccess: (res) => {
            onSuccess?.(res.data?.data as IAddress)
            onCancel?.()
          },
          onError: (res) => {
            populateError(form, res as IApiError)
          },
        }
      )
    } else {
      createMutation.mutate(data, {
        onSuccess: (res) => {
          onSuccess?.(res.data?.data as IAddress)
          onCancel?.()
        },
        onError: (res) => {
          populateError(form, res as IApiError)
        },
      })
    }
  }
  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className='max-w-2xl grid grid-cols-2 gap-4 mt-2'
    >
      <TextInput
        control={form.control}
        name='firstName'
        label='First Name'
        withAsterisk
        placeholder='First Name'
      />
      <TextInput
        control={form.control}
        name='lastName'
        label='Last Name'
        withAsterisk
        placeholder='Last Name'
      />
      <Select
        control={form.control}
        name='countryCode'
        label='Country'
        placeholder='Country'
        withAsterisk
        disabled
        data={[
          { label: "United States", value: "US" },
          { label: "Canada", value: "CA" },
          { label: "India", value: "IN" },
        ]}
      />
      <TextInput
        control={form.control}
        name='phone'
        label='Phone Number'
        placeholder='Phone Number'
        min={0}
      />
      <div className='grid grid-cols-2  col-span-2 gap-4'>
        <TextInput
          control={form.control}
          name='street'
          label='Street Address'
          withAsterisk
          placeholder='Street Address'
        />
        <Select
          control={form.control}
          name='state'
          label='State'
          withAsterisk
          searchable
          placeholder='State'
          data={states.map((state) => ({
            label: state,
            value: state,
          }))}
        />
      </div>
      <div className='col-span-2 grid grid-cols-2 md:grid-cols-3 gap-5'>
        <TextInput
          control={form.control}
          name='zipCode'
          label='Zip Code'
          withAsterisk
          placeholder='Zip Code'
        />
        <TextInput
          control={form.control}
          name='city'
          label='City'
          withAsterisk
          placeholder='City'
        />
      </div>

      <div className='col-span-2 '>
        <Checkbox
          control={form.control}
          name='isDefault'
          label='Set as default shipping address'
        />
        <div className='flex  gap-2 mt-5'>
          <Button variant='default' type='button' onClick={onCancel} px='xl'>
            Cancel
          </Button>
          <Button
            loading={createMutation.isPending || updateMutation.isPending}
            px='xl'
            type='submit'
          >
            Save
          </Button>
        </div>
      </div>
    </form>
  )
}

export default AddressForm
