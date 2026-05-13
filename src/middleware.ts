import ky, { HTTPError } from "ky"
import { cookies } from "next/headers"
import { NextRequest, NextResponse } from "next/server"
import { IApiResponse } from "./api/types"
import { IBetterAuthSessionResponse } from "./api/clients/AuthClient"

const authProtectedRoutes = ["/checkout", "/wish-list"]

// Paths that should be excluded from redirection checks
const excludedPaths = [
  "/_next",
  "/api",
  "/static",
  "/favicon.ico",
  "/robots.txt",
  "/sitemap.xml",
  "/manifest.json",
  "/.well-known",
]

// Helper function to check if path should be excluded
function shouldExcludeFromRedirection(pathname: string): boolean {
  return excludedPaths.some((prefix) => pathname.startsWith(prefix))
}

// Helper function to check redirection
async function checkRedirection(pathname: string) {
  try {
    const encodedPath = encodeURIComponent(pathname)
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/store/redirection?path=${encodedPath}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    )

    if (!response.ok) {
      return null
    }

    const data = (await response.json()) as IApiResponse<{
      statusCode: number
      redirectTo: string
    }>

    return data.data
  } catch (error) {
    // Silently fail - if redirection check fails, continue with normal flow
    return null
  }
}

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname

  // Skip redirection check for excluded paths
  if (shouldExcludeFromRedirection(pathname)) {
    return NextResponse.next()
  }

  if (pathname.startsWith("/checkout/payment/response")) {
    return NextResponse.next()
  }

  // Check for redirection rules BEFORE processing the request
  // This catches all 404s and redirects them if a rule exists
  const redirectionData = await checkRedirection(pathname)
  if (redirectionData?.redirectTo) {
    const { redirectTo, statusCode } = redirectionData

    // Normalize the target URL
    const normalizedTarget =
      redirectTo.startsWith("/") || redirectTo.startsWith("http")
        ? redirectTo
        : `/${redirectTo}`

    // Determine if it's a permanent redirect
    const isPermanent = statusCode === 301 || statusCode === 308

    // Check if it's an external URL
    const isExternal = normalizedTarget.startsWith("http://") || normalizedTarget.startsWith("https://")

    // For external URLs, use the URL directly; for internal, resolve against req.url
    const redirectUrl = isExternal 
      ? normalizedTarget 
      : new URL(normalizedTarget, req.url).toString()

    // Return appropriate redirect response
    return NextResponse.redirect(redirectUrl, {
      status: isPermanent ? 308 : 307, // Use 308 for permanent, 307 for temporary
    })
  }

  const isAuthView = req.nextUrl.searchParams.get("view") === "sign-in-email"
  const isHomePage = pathname === "/"
  const isAccountPage = pathname.startsWith("/account")
  const isProtectedRoute = authProtectedRoutes.some((route) =>
    pathname.startsWith(route)
  )

  // If we're on home page with sign-in view, check auth to maybe remove the parameter
  // Otherwise if we're on home page without auth view, do nothing
  if (isHomePage && !isAuthView) {
    return NextResponse.next()
  }

  try {
    const session = await ky<IBetterAuthSessionResponse>(
      process.env.NEXT_PUBLIC_BASE_URL + "/api/auth/get-session",
      {
        credentials: "include",
        headers: {
          Cookie: cookies().toString(),
        },
      }
    ).json()

    // User is logged in
    if (session?.user) {
      // Always remove sign-in-email view parameter if user is logged in
      if (isAuthView) {
        const url = new URL(req.url)
        url.searchParams.delete("view")
        return NextResponse.redirect(url)
      }
      return NextResponse.next()
    }

    // User is not logged in
    if (isHomePage && isAuthView) {
      // Allow access to sign-in page
      return NextResponse.next()
    }

    // Redirect to sign-in if trying to access account pages or protected routes
    if (isAccountPage || isProtectedRoute) {
      return NextResponse.redirect(new URL("/?view=sign-in-email", req.url))
    }
    return NextResponse.next()
  } catch (error) {
    if (error instanceof HTTPError) {
      const response = error.response
      if (response.status === 401 && (isAccountPage || isProtectedRoute)) {
        return NextResponse.redirect(new URL("/?view=sign-in-email", req.url))
      }
    }
    return NextResponse.next()
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
}
