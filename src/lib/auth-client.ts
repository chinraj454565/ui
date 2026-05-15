import { createAuthClient } from "better-auth/react";

// Better Auth server is mounted at NEXT_PUBLIC_AUTH_URL/auth (basePath "/auth",
// not the default "/api/auth"). Including the path in baseURL overrides the
// default basePath — see better-auth docs.
//
// `credentials: "include"` is required for the browser to attach the session
// cookie on cross-origin requests. The cookie itself must be set by the auth
// server with `SameSite=None; Secure` for this to work — that's a server-side
// Better Auth config (`advanced.defaultCookieAttributes`), not a client one.
export const authClient = createAuthClient({
  baseURL: `${process.env.NEXT_PUBLIC_AUTH_URL}/auth`,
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
