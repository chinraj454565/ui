import Medusa from "@medusajs/medusa-js"
import { NextResponse } from "next/server"

// Defaults to standard port for Medusa server
let MEDUSA_BACKEND_URL = "http://localhost:9000"

if (process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL) {
  MEDUSA_BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL
}

export const medusaClient = new Medusa({
  baseUrl: MEDUSA_BACKEND_URL,
  maxRetries: 3,
})

export const GET = async () => {
  const products = await medusaClient.customers.create({
    email: "test@test.com",
    first_name: "Test",
    last_name: "Test",
    password: "test",
  })
  console.log(products)
  return NextResponse.json({
    message: "DOne",
  })
}
