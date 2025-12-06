import { IApiError } from "@/api/types/index";
import { populateError } from "@/modules/core/lib/error";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@mantine/core";
import type { FC } from "react";
import { useForm } from "react-hook-form";
import { PasswordInput } from "react-hook-form-mantine";
import { usePasswordUpdateMutation } from "../../mutations/use-password-update-mutation";
import { passwordUpdateSchema, PasswordUpdateSchema } from "./schema";

interface PasswordFormProps {
  onSuccess: () => void;
}

const PasswordForm: FC<PasswordFormProps> = ({ onSuccess }) => {
  const form = useForm<PasswordUpdateSchema>({
    resolver: zodResolver(passwordUpdateSchema),
  });

  const mutation = usePasswordUpdateMutation();

  const onSubmit = (data: PasswordUpdateSchema) => {
    mutation.mutate(data, {
      onSuccess: () => {
        onSuccess?.();
      },
      onError: (err) => {
        const e = err as IApiError;
        populateError(form, e);
      },
    });
  };

  return (
    <form className="space-y-2" onSubmit={form.handleSubmit(onSubmit)}>
      <PasswordInput
        label="Current Password"
        control={form.control}
        radius={"xl"}
        name="currentPassword"
      />
      <PasswordInput
        label="New Password"
        control={form.control}
        radius={"xl"}
        name="newPassword"
      />
      <PasswordInput
        label="Confirm Password"
        control={form.control}
        name="confirmPassword"
        radius={"xl"}
      />
      <Button loading={mutation.isPending} type="submit">
        Update Password
      </Button>
    </form>
  );
};

export default PasswordForm;
