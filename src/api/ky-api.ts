import { ProductClient } from "./clients/ProductKyClient"
import { TagKyClient } from "./clients/TagKyClient"

export const kyApi = {
  product: new ProductClient(),
  tag: new TagKyClient(),
}
