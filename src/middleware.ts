import ky, { HTTPError } from "ky"
import { cookies } from "next/headers"
import { NextRequest, NextResponse } from "next/server"
import { IApiResponse } from "./api/types"
import { ISession } from "./modules/types/auth"

const authProtectedRoutes = ["/checkout", "/wish-list"]

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname

  if (pathname.startsWith("/checkout/payment/response")) {
    return NextResponse.next()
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

  if (!isProtectedRoute) {
    return NextResponse.next()
  }

  try {
    const user = await ky<IApiResponse<ISession>>(
      process.env.NEXT_PUBLIC_BASE_URL + "/api/v1/store/auth/session",
      {
        credentials: "include",
        headers: {
          Cookie: cookies().toString(),
        },
      }
    ).json()

    // User is logged in
    if (user.data?.customer) {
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
  matcher: ["/account/:path*", "/checkout/:path*", "/wish-list/:path*"],
}
