import { NextRequest, NextResponse } from "next/server"
import { IApiResponse } from "./api/types"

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

function shouldExcludeFromRedirection(pathname: string): boolean {
  return excludedPaths.some((prefix) => pathname.startsWith(prefix))
}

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
    const isExternal =
      normalizedTarget.startsWith("http://") ||
      normalizedTarget.startsWith("https://")

    // For external URLs, use the URL directly; for internal, resolve against req.url
    const redirectUrl = isExternal
      ? normalizedTarget
      : new URL(normalizedTarget, req.url).toString()

    // Return appropriate redirect response
    return NextResponse.redirect(redirectUrl, {
      status: isPermanent ? 308 : 307, // Use 308 for permanent, 307 for temporary
    })
  }

  // Auth-based redirects (protected routes, sign-in modal toggling) are now
  // handled client-side via authClient.useSession in route components.
  // Middleware can't read the Better Auth session cookie because it's set on
  // the auth server's domain (NEXT_PUBLIC_AUTH_URL), not on the storefront
  // origin — they're cross-domain.
  return NextResponse.next()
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
