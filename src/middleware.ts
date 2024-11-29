import ky, { HTTPError } from "ky"
import { cookies } from "next/headers"
import { NextRequest, NextResponse } from "next/server"
import { IApiResponse } from "./api/types"
import { ISession } from "./modules/types/auth"

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname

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

    if (!user.data?.customer) {
      return NextResponse.redirect(new URL("/?view=sign-in-email", req.url))
    }

    // if (!user?.data?.customer && req.nextUrl.pathname === "/") {
    //   return NextResponse.next()
    // }
  } catch (error) {
    if (error instanceof HTTPError) {
      const response = error.response
      if (response.status === 401) {
        return NextResponse.redirect(new URL("/?view=sign-in-email", req.url))
      }
    }
  }

  // if (
  //   req.nextUrl.searchParams.has("view") &&
  //   req.nextUrl.searchParams.get("view") === "sign-in-email"
  // ) {
  //   const url = new URL(req.url)
  //   url.searchParams.delete("view")
  //   return NextResponse.redirect(url)
  // }
  // return NextResponse.next()
  return NextResponse.next()
}

export const config = {
  matcher: ["/account/:path*", "/"],
}
