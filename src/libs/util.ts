export const formatPrice = (amount: number) => {
  if (amount < 1) return "0"
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export const getAsset = (url: string) => {
  return process.env.NEXT_PUBLIC_ASSETS_URL + "/" + url
}
