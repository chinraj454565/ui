import { authClient } from "@/lib/auth-client";
import FloatingInput from "@/components/common/floating-input";

import { useAuthModalStore } from "@/modules/auth/store";
import { useTurnstile } from "@/modules/common/hooks/use-turnstile";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Divider } from "@mantine/core";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { type FC } from "react";
import { useForm } from "react-hook-form";
import { PasswordInput, TextInput } from "react-hook-form-mantine";
import { toast } from "react-toastify";
import { signUpEmailFormSchema, SignUpEmailFormSchema } from "./schema";
import { usePixel } from "@/modules/pixel/hooks/use-pixel";
import { useGTM } from "@/modules/gtm/use-gtm";

interface SignUpEmailFormProps {
  storeTitle: string;
}

const SignUpEmailForm: FC<SignUpEmailFormProps> = ({ storeTitle }) => {
  const { setCurrentView, setIsModalOpened } = useAuthModalStore();

  const { trackCompleteRegistration } = usePixel();
  const { trackSignUp: trackCompleteRegistrationGTM } = useGTM();

  const form = useForm<SignUpEmailFormSchema>({
    defaultValues: {
      email: "",
      password: "",
      firstName: "",
      lastName: "",
      phone: "",
    },
    resolver: zodResolver(signUpEmailFormSchema),
  });

  const mutation = useMutation({
    mutationFn: async (data: SignUpEmailFormSchema) => {
      // Better Auth `/sign-up/email` only accepts { email, password, name }.
      // firstName/lastName/phone must be configured server-side via
      // user.additionalFields if needed.
      const { error } = await authClient.signUp.email({
        email: data.email,
        password: data.password,
        name: `${data.firstName} ${data.lastName}`.trim(),
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("You're now registered successfully.");

      trackCompleteRegistration();
      trackCompleteRegistrationGTM();
      setIsModalOpened(false);
    },
    onError: (error: { message?: string }) => {
      toast.error(error?.message ?? "Failed to sign up. Please try again.");
    },
  });

  const onSubmit = (data: SignUpEmailFormSchema) => {
    mutation.mutate(data);
  };

  const { TurnstileComponent } = useTurnstile();

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-2">
          <FloatingInput
            withAsterisk
            label="First Name"
            placeholder="First Name"
            renderInput={(props) => (
              <TextInput name="firstName" control={form.control} {...props} />
            )}
          />
          <FloatingInput
            label="Last Name"
            withAsterisk
            placeholder="Last Name"
            renderInput={(props) => (
              <TextInput name="lastName" control={form.control} {...props} />
            )}
          />
        </div>
        <FloatingInput
          label="Phone"
          placeholder="Phone"
          renderInput={(props) => (
            <TextInput name="phone" control={form.control} {...props} />
          )}
        />
        <FloatingInput
          label="Email"
          withAsterisk
          placeholder="Email"
          renderInput={(props) => (
            <TextInput
              withAsterisk
              name="email"
              control={form.control}
              {...props}
            />
          )}
        />
        <FloatingInput
          withAsterisk
          label="Password"
          placeholder="Password"
          renderInput={({ ...props }) => (
            <PasswordInput name="password" control={form.control} {...props} />
          )}
        />
      </div>

      <div className="text-xs text-gray-500 max-w-[80%]">
        By clicking &quot;Sign Up&quot;, you (1) agree to the current version of
        our{" "}
        <Link
          className="text-primary uppercase font-semibold underline"
          href="/terms-and-conditions"
        >
          TERMS OF USE
        </Link>
        , and (2) have read {storeTitle}
        <Link
          className="text-primary uppercase font-semibold underline"
          href="/privacy-policy"
        >
          Privacy Policy
        </Link>
      </div>
      {TurnstileComponent}
      <div className="w-full">
        <Button
          // loading={mutation.isPending}
          type="submit"
          radius="xl"
          color="primary"
          className=" w-1/2"
          // disabled={!isVerified}
        >
          Sign Up
        </Button>
      </div>

      <Divider />
      <p className="text-sm font-bold">Already have an account? </p>
      <div>
        <Button
          variant="outline"
          onClick={() => setCurrentView("sign-in-email")}
          color="primary"
          radius="xl"
        >
          Sign In
        </Button>
      </div>
    </form>
  );
};

export default SignUpEmailForm;
