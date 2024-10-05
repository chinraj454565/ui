import { IPrice } from "@/modules/types/cart"

export function calculateFinalPrice(price: IPrice | undefined): string {
  if (!price?.d[0]) return "0"

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price.d[0])
}
