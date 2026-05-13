import { ForgotPasswordEmailFormSchema } from "@/modules/auth/forgot-password/form/schema";
import { ResetPasswordSchema } from "@/modules/auth/reset-password/form/schema";
import { SigninEmailFormSchema } from "@/modules/auth/sign-in/form/schema/sign-in-email";
import { SignUpEmailFormSchema } from "@/modules/auth/sign-up/form/email/schema";
import { IBetterAuthSession, IBetterAuthUser } from "@/modules/types/auth";
import { AxiosRequestConfig } from "axios";
import { afAuth } from "../fetcher";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export interface IBetterAuthSessionResponse {
  user: IBetterAuthUser;
  session: IBetterAuthSession;
}

export class AuthClient {
  async loginWithEmail(data: SigninEmailFormSchema) {
    return afAuth.post("/sign-in/email", {
      email: data.email,
      password: data.password,
    });
  }

  async logout() {
    return afAuth.post("/sign-out");
  }

  async session(options?: AxiosRequestConfig) {
    return afAuth.get<IBetterAuthSessionResponse>("/get-session", options);
  }

  async registerWithEmail(data: SignUpEmailFormSchema) {
    // Better Auth's default `/sign-up/email` only accepts:
    //   email, password, name, image?, callbackURL?
    // Adding unknown fields (firstName/lastName/phone) causes a 400 unless
    // the server has `additionalFields` configured on the user model.
    // If you need those, configure them server-side and re-add here.
    return afAuth.post("/sign-up/email", {
      email: data.email,
      password: data.password,
      name: `${data.firstName} ${data.lastName}`.trim(),
    });
  }

  async loginWithGoogle() {
    const callbackURL = encodeURIComponent(
      `${BASE_URL ?? window.location.origin}${window.location.pathname}${
        window.location.search
      }`
    );
    window.location.href = `${BASE_URL}/api/auth/sign-in/social?provider=google&callbackURL=${callbackURL}`;
  }

  async loginWithApple() {
    const callbackURL = encodeURIComponent(
      `${BASE_URL ?? window.location.origin}${window.location.pathname}${
        window.location.search
      }`
    );
    window.location.href = `${BASE_URL}/api/auth/sign-in/social?provider=apple&callbackURL=${callbackURL}`;
  }

  async forgotPasswordEmail(data: ForgotPasswordEmailFormSchema) {
    return afAuth.post("/forget-password", {
      email: data.email,
      redirectTo: `${BASE_URL}/reset-password`,
    });
  }

  async resendVerificationEmail(email: string) {
    return afAuth.post("/send-verification-email", {
      email,
      callbackURL: `${BASE_URL}/verify-email`,
    });
  }

  async verifyEmail(_email: string, token: string) {
    return afAuth.get("/verify-email", { params: { token } });
  }

  async resetPassword(data: ResetPasswordSchema) {
    return afAuth.post("/reset-password", {
      newPassword: data.password,
      token: data.token,
    });
  }

  async requestDeleteAccount() {
    return afAuth.post("/delete-user", {
      callbackURL: `${BASE_URL}/account-deleted`,
    });
  }

  async verifyDeleteAccountOtp(_otp: string) {
    // Better Auth uses a verification link sent to email after `/delete-user`.
    // No OTP-verify endpoint exists by default — kept as a noop for API
    // backwards-compat. Replace with a custom server plugin if OTP is required.
    return Promise.resolve({ data: { success: true } });
  }

  async confirmDeleteAccount(token: string) {
    return afAuth.post("/delete-user/callback", { token });
  }

  async getAccountStatus() {
    // Better Auth has no equivalent default endpoint. Returning a stub so
    // existing consumers don't crash; replace with a real customer-status
    // endpoint on your application API when needed.
    return Promise.resolve({
      data: { data: { isDeleted: false } as { isDeleted: boolean } },
    });
  }
}
