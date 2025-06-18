"use client"
import { IApiError } from "@/api/types"
import { useSession } from "@/modules/auth/queries/use-session"
import { populateError } from "@/modules/core/lib/error"
import { IAddress } from "@/modules/types/address"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@mantine/core"
import type { FC } from "react"
import { useForm } from "react-hook-form"
import { Checkbox, TextInput, Select } from "react-hook-form-mantine"

import { useMediaQuery } from "@mantine/hooks"
import { useState } from "react"
import { useAddAddressMutation } from "@/modules/account/mutations/use-add-address"
import { useUpdateAddressMutation } from "@/modules/account/mutations/use-update-address"
import states from "@/modules/account/data/states.json"
import { ShippingAddressFormSchema, shippingAddressFormSchema } from "./schema"

interface ShippingAddressFormProps {
  selectedAddress: IAddress | null | undefined
  cartId: string
  onClose: () => void
  onSuccess?: (address: IAddress) => void
}

const ShippingAddressForm: FC<ShippingAddressFormProps> = ({
  selectedAddress,
  onClose,
  onSuccess,
}) => {
  const { customer } = useSession()
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [stateSearch, setStateSearch] = useState("")
  const [showStateDropdown, setShowStateDropdown] = useState(false)
  const form = useForm<ShippingAddressFormSchema>({
    defaultValues: {
      countryCode: selectedAddress?.countryCode || "IN",
      firstName: selectedAddress?.firstName || customer?.firstName || "",
      lastName: selectedAddress?.lastName || customer?.lastName || "",
      phone: selectedAddress?.phone || customer?.phone || "",
      street: selectedAddress?.street || "",
      city: selectedAddress?.city || "",
      state: selectedAddress?.state || "",
      zipCode: selectedAddress?.zipCode || "",
      isDefault: selectedAddress?.isDefault || false,
    },
    resolver: zodResolver(shippingAddressFormSchema),
  })

  const createMutation = useAddAddressMutation()
  const updateMutation = useUpdateAddressMutation()

  const onSubmit = (data: ShippingAddressFormSchema) => {
    if (selectedAddress) {
      updateMutation.mutate(
        { id: selectedAddress.id, data },
        {
          onSuccess: (res) => {
            onSuccess?.(res.data?.data as IAddress)
            onClose()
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
          onClose()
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
        withAsterisk
      />
      <div className='grid grid-cols-2 col-span-2 gap-4'>
        <TextInput
          control={form.control}
          name='street'
          label='Street Address'
          withAsterisk
          placeholder='Street Address'
        />
        <div>
          <label className='text-sm font-medium text-gray-700 mb-1 block'>
            State <span className='text-red-500'>*</span>
          </label>
          {isMobile ? (
            // Custom searchable dropdown for mobile with Mantine-like UI
            <div className='relative'>
              <div
                className={`relative w-full min-h-[36px] px-3 py-2 border rounded bg-white text-sm cursor-pointer ${
                  form.formState.errors.state
                    ? "border-red-500"
                    : showStateDropdown
                    ? "border-primary/10 ring-1 ring-primary/10"
                    : "border-gray-300 hover:border-gray-400"
                } transition-colors`}
                style={{ pointerEvents: "auto" }}
                onClick={(e) => {
                  e.stopPropagation()
                  setShowStateDropdown(!showStateDropdown)
                  if (!showStateDropdown) {
                    setStateSearch("")
                  }
                }}
                onTouchStart={(e) => e.stopPropagation()}
              >
                {showStateDropdown ? (
                  <input
                    type='text'
                    value={stateSearch}
                    onChange={(e) => setStateSearch(e.target.value)}
                    placeholder='Search states...'
                    className='w-full bg-transparent outline-none text-sm'
                    style={{ pointerEvents: "auto" }}
                    onClick={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                    autoFocus
                  />
                ) : (
                  <div className='flex items-center justify-between'>
                    <span
                      className={
                        form.watch("state") ? "text-gray-900" : "text-gray-500"
                      }
                    >
                      {form.watch("state") || "State"}
                    </span>
                    <svg
                      className={`w-4 h-4 text-gray-400 transition-transform ${
                        showStateDropdown ? "rotate-180" : ""
                      }`}
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M19 9l-7 7-7-7'
                      />
                    </svg>
                  </div>
                )}
              </div>

              {showStateDropdown && (
                <div
                  className='absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded shadow-lg max-h-40 overflow-auto z-[999999]'
                  style={{
                    pointerEvents: "auto",
                    WebkitOverflowScrolling: "touch",
                    overscrollBehavior: "contain",
                    boxShadow:
                      "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                  }}
                  onClick={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  {states
                    .filter((state) =>
                      state.toLowerCase().includes(stateSearch.toLowerCase())
                    )
                    .map((state) => (
                      <div
                        key={state}
                        className={`px-3 py-2 cursor-pointer text-sm transition-colors ${
                          form.watch("state") === state
                            ? "bg-primary/10 text-primary"
                            : "text-gray-900 hover:bg-gray-50"
                        }`}
                        style={{ pointerEvents: "auto" }}
                        onClick={(e) => {
                          e.stopPropagation()
                          form.setValue("state", state)
                          setShowStateDropdown(false)
                          setStateSearch("")
                        }}
                        onTouchStart={(e) => e.stopPropagation()}
                      >
                        <div className='flex items-center justify-between'>
                          <span>{state}</span>
                          {form.watch("state") === state && (
                            <svg
                              className='w-4 h-4 text-primary'
                              fill='currentColor'
                              viewBox='0 0 20 20'
                            >
                              <path
                                fillRule='evenodd'
                                d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z'
                                clipRule='evenodd'
                              />
                            </svg>
                          )}
                        </div>
                      </div>
                    ))}
                  {states.filter((state) =>
                    state.toLowerCase().includes(stateSearch.toLowerCase())
                  ).length === 0 && (
                    <div className='px-3 py-2 text-gray-500 text-sm text-center'>
                      No options found
                    </div>
                  )}
                </div>
              )}

              {/* Backdrop to close dropdown */}
              {showStateDropdown && (
                <div
                  className='fixed inset-0 z-[999998]'
                  style={{ pointerEvents: "auto" }}
                  onClick={() => setShowStateDropdown(false)}
                  onTouchStart={() => setShowStateDropdown(false)}
                />
              )}
            </div>
          ) : (
            // Mantine Select for desktop
            <Select
              control={form.control}
              name='state'
              onChange={(value) => form.setValue("state", value || "")}
              classNames={{
                dropdown: "!z-[999999] !pointer-events-auto !overflow-auto",
                option: "!pointer-events-auto",
                options:
                  "!pointer-events-auto !overflow-auto !overscroll-contain",
              }}
              styles={{
                dropdown: {
                  zIndex: "999999 !important",
                },
                options: {
                  overflow: "auto !important",
                },
              }}
              comboboxProps={{
                withinPortal: true,
                zIndex: 999999,
                position: "bottom-start",

                portalProps: {
                  target: document.body,
                },
                dropdownPadding: 0,
                middlewares: {
                  flip: true,
                  shift: true,
                },
              }}
              searchable
              placeholder='State'
              data={states.map((state) => ({
                label: state,
                value: state,
              }))}
              onClick={(e) => e.stopPropagation()}
              onFocus={(e) => e.stopPropagation()}
            />
          )}
          {form.formState.errors.state && (
            <div className='text-red-500 text-xs mt-1'>
              {form.formState.errors.state.message}
            </div>
          )}
        </div>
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

      <div className='col-span-2'>
        <Checkbox
          control={form.control}
          name='isDefault'
          label='Set as default shipping address'
        />
        <div className='flex gap-2 mt-5'>
          <Button variant='default' type='button' onClick={onClose} px='xl'>
            Cancel
          </Button>
          <Button
            loading={createMutation.isPending || updateMutation.isPending}
            px='xl'
            type='submit'
            color='primary'
          >
            Save
          </Button>
        </div>
      </div>
    </form>
  )
}

export default ShippingAddressForm
