import { revalidateTag } from "next/cache"
import { NextRequest } from "next/server"

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)

  const tag = searchParams.get("tag")

  if (!tag) {
    return new Response("No tag provided", { status: 400 })
  }

  revalidateTag(tag, "max")

  return new Response("Revalidated", { status: 200 })
}
