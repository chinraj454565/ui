import FloatingInput from "@/components/common/floating-input";
import { authClient } from "@/lib/auth-client";
import { useTurnstile } from "@/modules/common/hooks/use-turnstile";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@mantine/core";
import { useMutation } from "@tanstack/react-query";
import { type FC } from "react";
import { useForm } from "react-hook-form";
import { TextInput } from "react-hook-form-mantine";
import { toast } from "react-toastify";
import { useAuthModalStore } from "../../store";
import {
  ForgotPasswordEmailFormSchema,
  forgotPasswordEmailFormSchema,
} from "./schema";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const ForgotPasswordEmailForm: FC = () => {
  const { setCurrentView } = useAuthModalStore();

  const form = useForm<ForgotPasswordEmailFormSchema>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(forgotPasswordEmailFormSchema),
  });

  const mutation = useMutation({
    mutationFn: async (data: ForgotPasswordEmailFormSchema) => {
      const { error } = await authClient.requestPasswordReset({
        email: data.email,
        redirectTo: `${BASE_URL}/reset-password`,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success(
        "Password reset instructions have been sent to your email.",
      );
      setCurrentView("sign-in-email");
    },
    onError: (error: { message?: string }) => {
      toast.error(error?.message ?? "Failed to send reset email.");
    },
  });

  const onSubmit = (data: ForgotPasswordEmailFormSchema) => {
    mutation.mutate(data);
  };

  const { TurnstileComponent, isVerified } = useTurnstile();

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-2">
        <FloatingInput
          label="Email"
          placeholder="Email"
          renderInput={(props) => (
            <TextInput name="email" control={form.control} {...props} />
          )}
        />
      </div>
      {TurnstileComponent}
      <div className="w-full">
        <Button
          loading={mutation.isPending}
          type="submit"
          radius="xl"
          color="primary"
          fullWidth
          disabled={!isVerified}
        >
          Reset Password
        </Button>
      </div>
      <div>
        <Button
          variant="subtle"
          type="button"
          onClick={() => setCurrentView("sign-in-email")}
          color="gray"
        >
          Back to Sign In
        </Button>
      </div>
    </form>
  );
};

export default ForgotPasswordEmailForm;
