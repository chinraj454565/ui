import { GlobalScriptKyClient } from "./clients/GlobalScriptKyClient"
import { ProductClient } from "./clients/ProductKyClient"
import { RedirectionClient } from "./clients/RedirectionKyClient"
import { StoreSettingKyClient } from "./clients/StoreSettingKyClient"
import { TagKyClient } from "./clients/TagKyClient"

export const kyApi = {
  product: new ProductClient(),
  tag: new TagKyClient(),
  globalScript: new GlobalScriptKyClient(),
  storeSetting: new StoreSettingKyClient(),
  redirection: new RedirectionClient(),
}
