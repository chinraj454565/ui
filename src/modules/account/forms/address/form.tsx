"use client";
import { IApiError } from "@/api/types/index";
import { useSession } from "@/modules/auth/queries/use-session";
import { populateError } from "@/modules/core/lib/error";
import { IAddress } from "@/modules/types/address";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@mantine/core";
import type { FC } from "react";
import { useForm } from "react-hook-form";
import { Checkbox, Select, TextInput } from "react-hook-form-mantine";
import states from "../../data/states.json";
import { useAddAddressMutation } from "../../mutations/use-add-address";
import { useUpdateAddressMutation } from "../../mutations/use-update-address";
import { addressFormSchema, AddressFormSchema } from "./schema";

interface AddressFormProps {
  onCancel?: () => void;
  onSuccess?: (address: IAddress) => void;
  address?: IAddress;
}

const AddressForm: FC<AddressFormProps> = ({
  onCancel,
  address,
  onSuccess,
}) => {
  const { customer } = useSession();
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
  });
  const createMutation = useAddAddressMutation();
  const updateMutation = useUpdateAddressMutation();

  const handlePhonePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    let pastedText = e.clipboardData.getData("text/plain").trim();

    // Remove any non-digit characters
    pastedText = pastedText.replace(/\D/g, "");

    // Handle different formats
    if (pastedText.startsWith("91") && pastedText.length === 12) {
      // Format: 91XXXXXXXXXX (12 digits)
      pastedText = pastedText.slice(2);
    } else if (pastedText.length > 10) {
      // If more than 10 digits, take the last 10
      pastedText = pastedText.slice(-10);
    }

    // Set the cleaned value
    form.setValue("phone", pastedText, { shouldValidate: true });
  };

  const onSubmit = (data: AddressFormSchema) => {
    if (address) {
      updateMutation.mutate(
        { id: address.id, data },
        {
          onSuccess: (res) => {
            onSuccess?.(res.data?.data as IAddress);
            onCancel?.();
          },
          onError: (res) => {
            populateError(form, res as IApiError);
          },
        },
      );
    } else {
      createMutation.mutate(data, {
        onSuccess: (res) => {
          onSuccess?.(res.data?.data as IAddress);
          onCancel?.();
        },
        onError: (res) => {
          populateError(form, res as IApiError);
        },
      });
    }
  };
  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="max-w-2xl space-y-6"
    >
      {/* Contact Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Contact</h2>
        <div className="grid grid-cols-1  gap-4">
          <TextInput
            control={form.control}
            name="phone"
            label="Contact number"
            withAsterisk
            placeholder="Contact number"
            onPaste={handlePhonePaste}
          />
          {/* <TextInput
            control={form.control}
            name='email'
            label='Email ID'
            placeholder='Email ID'
          /> */}
        </div>
      </div>

      {/* Delivery Address Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Delivery address</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextInput
            control={form.control}
            name="firstName"
            label="First name"
            withAsterisk
            placeholder="First name"
          />
          <TextInput
            control={form.control}
            name="lastName"
            label="Last name"
            withAsterisk
            placeholder="Last name"
          />
        </div>

        {/* <TextInput
          control={form.control}
          name='flat'
          label='Flat no/House no/ Building no'
          withAsterisk
          placeholder='e.g., 402, A-Wing'
        /> */}

        <TextInput
          control={form.control}
          name="street"
          label="Full Address"
          withAsterisk
          placeholder="e.g., Palm Grove Road"
        />

        <TextInput
          control={form.control}
          name="city"
          label="City/District"
          withAsterisk
          placeholder="City/District"
        />

        <div className="grid grid-cols-2 gap-4">
          <TextInput
            control={form.control}
            name="zipCode"
            label="Pincode"
            withAsterisk
            placeholder="Pincode"
          />
          <Select
            control={form.control}
            name="state"
            label="State"
            withAsterisk
            searchable
            placeholder="State"
            data={states.map((state) => ({ label: state, value: state }))}
          />
        </div>
      </div>

      {/* <div className='space-y-2'>
        <p className='text-sm font-medium'>Save as</p>
        <div className='flex gap-3'>
          {["Home", "Office", "Other"].map((type) => (
            <Button
              key={type}
              variant={form.watch("label") === type ? "filled" : "light"}
              color='pink'
              onClick={() => form.setValue("label", type)}
              size='xs'
              radius='xl'
            >
              {type}
            </Button>
          ))}
        </div>
      </div> */}

      {/* Default Checkbox & Actions */}
      <div className="space-y-4">
        <Checkbox
          control={form.control}
          name="isDefault"
          label="Make this as my default address"
        />
        <div className="flex gap-2">
          <Button variant="default" type="button" onClick={onCancel} px="xl">
            Cancel
          </Button>
          <Button
            loading={createMutation.isPending || updateMutation.isPending}
            px="xl"
            type="submit"
          >
            Save
          </Button>
        </div>
      </div>
    </form>
  );
};

export default AddressForm;
