import { PricedProduct } from "@medusajs/medusa/dist/types/pricing"
import { cookies } from "next/headers"
import { cache } from "react"
import { medusaClient } from "../medusa-client"

const getMedusaHeaders = (tags: string[] = []) => {
  const headers = {
    next: {
      tags,
    },
  } as Record<string, any>

  const token = cookies().get("_medusa_jwt")?.value

  if (token) {
    headers.authorization = `Bearer ${token}`
  } else {
    headers.authorization = ""
  }

  return headers
}

export const getProductByHandle = cache(async function (
  handle: string
): Promise<PricedProduct> {
  const headers = getMedusaHeaders(["products"])

  const product = await medusaClient.products
    .list({ handle }, headers)
    .then(({ products }) => products[0])
    .catch((err) => {
      throw err
    })

  return product
})
