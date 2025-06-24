import { ProductClient } from "./clients/ProductKyClient"
import { TagKyClient } from "./clients/TagKyClient"
import { WebsiteScriptKyClient } from "./clients/WebsiteScriptKyClient"

export const kyApi = {
  product: new ProductClient(),
  tag: new TagKyClient(),
  websiteScript: new WebsiteScriptKyClient(),
}
