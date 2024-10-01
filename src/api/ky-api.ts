import { ProductClient } from "./clients/ProductKyClient"

export const kyApi = {
  product: new ProductClient(),
}
