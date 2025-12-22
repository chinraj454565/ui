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
import { useAddAddressMutation } from "@/modules/account/mutations/use-add-address";
import { useUpdateAddressMutation } from "@/modules/account/mutations/use-update-address";
import states from "@/modules/account/data/states.json";
import { ShippingAddressFormSchema, shippingAddressFormSchema } from "./schema";

interface ShippingAddressFormProps {
  selectedAddress: IAddress | null | undefined;
  cartId: string;
  onClose: () => void;
  onSuccess?: (address: IAddress) => void;
}

const ShippingAddressForm: FC<ShippingAddressFormProps> = ({
  selectedAddress,
  onClose,
  onSuccess,
}) => {
  const { customer } = useSession();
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
  });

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

  const createMutation = useAddAddressMutation();
  const updateMutation = useUpdateAddressMutation();

  const onSubmit = (data: ShippingAddressFormSchema) => {
    if (selectedAddress) {
      updateMutation.mutate(
        { id: selectedAddress.id, data },
        {
          onSuccess: (res) => {
            onSuccess?.(res.data?.data as IAddress);
            onClose();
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
          onClose();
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
      className="max-w-2xl grid grid-cols-2 gap-4 mt-2"
    >
      <TextInput
        control={form.control}
        name="firstName"
        label="First Name"
        withAsterisk
        placeholder="First Name"
      />
      <TextInput
        control={form.control}
        name="lastName"
        label="Last Name"
        withAsterisk
        placeholder="Last Name"
      />
      <Select
        control={form.control}
        name="countryCode"
        label="Country"
        placeholder="Country"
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
        name="phone"
        label="Phone Number"
        placeholder="Phone Number"
        withAsterisk
        onPaste={handlePhonePaste}
      />
      <div className="grid grid-cols-2 col-span-2 gap-4">
        <TextInput
          control={form.control}
          name="street"
          label="Street Address"
          withAsterisk
          placeholder="Street Address"
        />
        <Select
          control={form.control}
          name="state"
          label="State"
          withAsterisk
          classNames={{
            dropdown: "!z-[99999]",
          }}
          styles={{
            dropdown: {
              zIndex: "99999 !important",
            },
          }}
          comboboxProps={{
            withinPortal: false,
          }}
          searchable
          placeholder="State"
          data={states.map((state) => ({
            label: state,
            value: state,
          }))}
        />
      </div>
      <div className="col-span-2 grid grid-cols-2 md:grid-cols-3 gap-5">
        <TextInput
          control={form.control}
          name="zipCode"
          label="Zip Code"
          withAsterisk
          placeholder="Zip Code"
        />
        <TextInput
          control={form.control}
          name="city"
          label="City"
          withAsterisk
          placeholder="City"
        />
      </div>

      <div className="col-span-2">
        <Checkbox
          control={form.control}
          name="isDefault"
          label="Set as default shipping address"
        />
        <div className="flex gap-2 mt-5">
          <Button variant="default" type="button" onClick={onClose} px="xl">
            Cancel
          </Button>
          <Button
            loading={createMutation.isPending || updateMutation.isPending}
            px="xl"
            type="submit"
            color="primary"
          >
            Save
          </Button>
        </div>
      </div>
    </form>
  );
};

export default ShippingAddressForm;
