// components/forms/profile/unified-profile-form.tsx
"use client";

import { useSession } from "@/modules/auth/queries/use-session";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Radio, TextInput } from "@mantine/core";
import { useForm, Controller } from "react-hook-form";

import { profileFormSchema, ProfileFormSchema } from "./schema";
import { useProfileUpdateMutation } from "../mutations/use-profile-update-mutation";
import { useEmailUpdateMutation } from "../mutations/use-email-update-mutation";
import { usePhoneUpdateMutation } from "../mutations/use-phone-update-mutation";
import { useEffect } from "react";

interface UnifiedProfileFormProps {
  onSuccess?: () => void;
}

const UnifiedProfileForm = ({ onSuccess }: UnifiedProfileFormProps) => {
  const { customer } = useSession();
  const emailUpdateMutation = useEmailUpdateMutation();
  const phoneUpdateMutation = usePhoneUpdateMutation();
  const profileUpdateMutation = useProfileUpdateMutation();

  const form = useForm<ProfileFormSchema>({
    defaultValues: {
      firstName: customer?.firstName ?? "",
      lastName: customer?.lastName ?? "",
      //   dob: customer?.dob ?? "",
      //   gender: customer?.gender ?? "Female",
      email: customer?.email ?? "",
      phone: customer?.phone ?? "",
    },
    resolver: zodResolver(profileFormSchema),
  });

  useEffect(() => {
    if (customer) {
      form.reset({
        firstName: customer.firstName ?? "",
        lastName: customer.lastName ?? "",
        email: customer.email ?? "",
        phone: customer.phone ?? "",
      });
    }
  }, [customer, form]);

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

  const onSubmit = (data: ProfileFormSchema) => {
    const updatePromises: Promise<unknown>[] = [];

    if (
      data.firstName !== customer?.firstName ||
      data.lastName !== customer?.lastName
    ) {
      updatePromises.push(
        profileUpdateMutation.mutateAsync({
          firstName: data.firstName,
          lastName: data?.lastName || "",
        }),
      );
    }

    if (data.email !== customer?.email) {
      updatePromises.push(
        emailUpdateMutation.mutateAsync({ email: data.email }),
      );
    }

    if (data.phone !== customer?.phone) {
      updatePromises.push(
        phoneUpdateMutation.mutateAsync({ phone: data.phone || "" }),
      );
    }

    Promise.all(updatePromises)
      .then(() => {
        form.reset(data);
        onSuccess?.();
      })
      .catch((err) => {
        console.error("Update failed:", err);
      });
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4 max-w-3xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextInput label="First Name" {...form.register("firstName")} />
        <TextInput label="Last Name" {...form.register("lastName")} />
        <TextInput
          label="Phone Number"
          {...form.register("phone")}
          onPaste={handlePhonePaste}
        />
        {/* <TextInput
          label='Date Of Birth'
          {...form.register("dob")}
          placeholder='DD/MM/YYYY'
        /> */}
        <TextInput label="Email Address" {...form.register("email")} />
      </div>

      {/* <Controller
        control={form.control}
        name='gender'
        render={({ field }) => (
          <Radio.Group label='Gender' {...field}>
            <div className='flex gap-4 mt-2'>
              <Radio value='Female' label='Female' />
              <Radio value='Male' label='Male' />
              <Radio value='Others' label='Others' />
            </div>
          </Radio.Group>
        )}
      /> */}

      <Button
        type="submit"
        className="rounded-sm px-10 mb-4"
        loading={profileUpdateMutation.isPending}
      >
        Save
      </Button>
    </form>
  );
};

export default UnifiedProfileForm;
