import { BrandKyClient } from "@/api/clients/BrandKyClient"

export const getBrand = async (handle: string) => {
  const brand = await new BrandKyClient().findByHandler(handle)
  return brand
}
