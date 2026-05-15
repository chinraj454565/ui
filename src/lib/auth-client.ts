import { createAuthClient } from "better-auth/react";

function resolveAuthBaseURL(authURL?: string) {
  if (!authURL) return undefined;

  const url = authURL.replace(/\/+$/, "");
  return url.replace(/(?:\/auth)+$/, "") + "/auth";
}

export const authClient = createAuthClient({
  baseURL: resolveAuthBaseURL(process.env.NEXT_PUBLIC_AUTH_URL),
  fetchOptions: {
    credentials: "include",
  },
});

export const {
  signIn,
  signUp,
  signOut,
  useSession,
  getSession,
  requestPasswordReset,
  resetPassword,
  sendVerificationEmail,
  verifyEmail,
  deleteUser,
} = authClient;
