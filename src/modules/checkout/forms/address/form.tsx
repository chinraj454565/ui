"use client"
import { api } from "@/api"
import { IApiError, IApiResponse } from "@/api/types"
import FloatingInput from "@/components/common/floating-input"
import { useSession } from "@/modules/auth/queries/use-session"
import { populateError } from "@/modules/core/lib/error"
import { IAddress, ICart } from "@/modules/types/cart"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import type { FC } from "react"
import { useForm } from "react-hook-form"
import { Checkbox, TextInput } from "react-hook-form-mantine"
import { toast } from "react-toastify"
import { ShippingAddressFormSchema, shippingAddressFormSchema } from "./schema"

interface ShippingAddressFormProps {
  selectedAddress: IAddress | null | undefined
  cartId: string
  onClose: () => void
}

const ShippingAddressForm: FC<ShippingAddressFormProps> = ({
  selectedAddress,
  onClose,
}) => {
  const form = useForm<ShippingAddressFormSchema>({
    defaultValues: {
      firstName: selectedAddress?.firstName || "",
      lastName: selectedAddress?.lastName || "",
      phone: selectedAddress?.phone || "",
      street: selectedAddress?.address1 || "",
      additionalInfo: selectedAddress?.address2 || "",
      zipCode: selectedAddress?.postalCode || "",
      city: selectedAddress?.city || "",
      // state: selectedAddress?.province || '',
      isDefault: selectedAddress?.isDefault || false,
    },
    resolver: zodResolver(shippingAddressFormSchema),
  })

  const { customer } = useSession()

  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (data: ShippingAddressFormSchema) => {
      const addressData = {
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        address1: data.street,
        address2: data.additionalInfo,
        city: data.city,
        postalCode: data.zipCode,
        metadata: {},
        isDefault: data.isDefault,
      }

      if (selectedAddress?.id) {
        return api.customer.updateAddress(selectedAddress.id, addressData)
      } else {
        return api.customer.createAddress(addressData)
      }
    },
    onSuccess: (response) => {
      toast.success("Shipping address updated successfully.")
      onClose?.()
      queryClient.invalidateQueries({ queryKey: ["customer"] })
      queryClient.setQueryData(
        ["cart"],
        (oldData?: AxiosResponse<IApiResponse<ICart>>) => {
          return {
            ...oldData,
            data: {
              ...oldData?.data,
              data: response?.data?.data,
            },
          } as AxiosResponse<IApiResponse<ICart>>
        }
      )
    },
    onError: (error: IApiError) => {
      populateError(form, error)
    },
  })

  const onSubmit = (data: ShippingAddressFormSchema) => {
    mutation.mutate(data)
  }

  console.log("form.formState.errors", form.formState.errors)

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className='flex flex-col gap-3 w-full'
    >
      <FloatingInput
        label='First Name'
        placeholder='First Name'
        renderInput={(props) => (
          <TextInput name='firstName' control={form.control} {...props} />
        )}
      />
      <FloatingInput
        label='Last Name'
        placeholder='Last Name'
        renderInput={(props) => (
          <TextInput name='lastName' control={form.control} {...props} />
        )}
      />

      <FloatingInput
        label='Phone (for delivery questions)'
        placeholder='Phone (for delivery questions)'
        renderInput={(props) => (
          <TextInput
            name='phone'
            {...props}
            control={form.control}
            maxLength={10}
            pattern='\d{10}'
            title='Please enter a 10-digit phone number'
          />
        )}
      />

      <FloatingInput
        label='Street Address'
        placeholder='Street Address'
        renderInput={(props) => (
          <TextInput name='street' control={form.control} {...props} />
        )}
      />
      <FloatingInput
        label='Additional Info'
        placeholder='Door buzzer, building code, Apt#...etc (optional)'
        renderInput={(props) => (
          <TextInput name='additionalInfo' control={form.control} {...props} />
        )}
      />
      <div className='flex gap-3'>
        <FloatingInput
          label='ZIP/Postal Code'
          placeholder='ZIP/Postal Code'
          renderInput={(props) => (
            <TextInput name='zipCode' control={form.control} {...props} />
          )}
        />
        {form.getValues("zipCode").length > 0 ? (
          <>
            <FloatingInput
              label='City'
              placeholder='City'
              renderInput={(props) => (
                <TextInput name='city' control={form.control} {...props} />
              )}
            />
            {/* <Select
							placeholder='State/Region'
							data={[{ value: 'TX', label: 'TX - Texas' }]}
							{...form.register('state', {
								onChange: (event) => {
									form.setValue('state', event);
								},
							})}
							style={{ flex: 1 }}
						/> */}
          </>
        ) : (
          <div>Enter ZIP/Postal Code to see City and State/Region.</div>
        )}
      </div>

      <Checkbox
        name='isDefault'
        required={false}
        label='Set as default shipping address'
        control={form.control}
      />
      <div className='flex justify-between mt-4'>
        <Button loading={mutation.isPending} variant='filled' type='submit'>
          Save & Continue
        </Button>
        -
        <Button onClick={onClose} variant='subtle'>
          Cancel
        </Button>
      </div>
    </form>
  )
}

export default ShippingAddressForm
