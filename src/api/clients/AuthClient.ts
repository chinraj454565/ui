import { ForgotPasswordEmailFormSchema } from "@/modules/auth/forgot-password/form/schema";
import { ResetPasswordSchema } from "@/modules/auth/reset-password/form/schema";
import { SigninEmailFormSchema } from "@/modules/auth/sign-in/form/schema/sign-in-email";
import { SignUpEmailFormSchema } from "@/modules/auth/sign-up/form/email/schema";
import { ISession } from "@/modules/types/auth";
import { AxiosRequestConfig } from "axios";
import { BaseClient } from "./templates/BaseClient";

export class AuthClient extends BaseClient {
  constructor() {
    super("store/auth");
  }

  async loginWithEmail(data: SigninEmailFormSchema) {
    return await this.post("/login/email", data);
  }

  async logout() {
    return await this.post("/logout");
  }

  async refresh() {
    return await this.post<ISession>("/refresh");
  }

  async session(options?: AxiosRequestConfig) {
    return await this.get<ISession>("/session", options);
  }

  async registerWithEmail(data: SignUpEmailFormSchema) {
    return await this.post("/register/email", data);
  }

  async loginWithGoogle() {
    return (window.location.href = `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/store/auth/login/google?redirect_uri=${window.location.href}`);
  }

  async loginWithApple() {
    return (window.location.href = `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/store/auth/login/apple?redirect_uri=${window.location.href}`);
  }

  async forgotPasswordEmail(data: ForgotPasswordEmailFormSchema) {
    return await this.post("/forgot-password/email", {
      email: data.email,
      type: "link",
    });
  }

  async resendVerificationEmail(email: string) {
    return await this.post("/resend-verification-email", { email });
  }

  async verifyEmail(email: string, token: string) {
    return await this.post("/verify-email", { email, token });
  }

  async resetPassword(data: ResetPasswordSchema) {
    return await this.post("/reset-password/email", data);
  }

  async requestDeleteAccount() {
    return await this.post("/request-delete-account");
  }

  async verifyDeleteAccountOtp(otp: string) {
    return await this.post("/verify-delete-account-otp", { otp });
  }

  async confirmDeleteAccount(otp: string) {
    return await this.post("/confirm-delete-account", { otp });
  }

  async getAccountStatus() {
    return await this.get("/account-status");
  }
}
