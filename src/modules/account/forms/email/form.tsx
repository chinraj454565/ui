import { IApiError } from "@/api/types/index";
import { useSession } from "@/modules/auth/queries/use-session";
import { populateError } from "@/modules/core/lib/error";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@mantine/core";
import type { FC } from "react";
import { useForm } from "react-hook-form";
import { TextInput } from "react-hook-form-mantine";
import { useEmailUpdateMutation } from "../../mutations/use-email-update-mutation";
import { emailFormSchema, EmailFormSchema } from "./schema";

interface EmailFormProps {
  onSuccess?: () => void;
}

const EmailForm: FC<EmailFormProps> = ({ onSuccess }) => {
  const { customer } = useSession();
  const form = useForm<EmailFormSchema>({
    defaultValues: {
      email: customer?.email ?? "",
    },
    resolver: zodResolver(emailFormSchema),
  });

  const emailUpdateMutation = useEmailUpdateMutation();

  const onSubmit = (data: EmailFormSchema) => {
    emailUpdateMutation.mutate(data, {
      onError: (error) => {
        populateError(form, error as IApiError);
      },
      onSuccess: () => {
        form.reset();
        onSuccess?.();
      },
    });
  };

  return (
    <form className="space-y-2" onSubmit={form.handleSubmit(onSubmit)}>
      <TextInput control={form.control} name="email" label="Email" />
      <Button type="submit" loading={emailUpdateMutation.isPending}>
        Update
      </Button>
    </form>
  );
};

export default EmailForm;
