import { IProductAttribute } from "@/modules/types/product-attributes"
import { CrudClient } from "./templates/CrudClient"

export class ProductAttributeClient extends CrudClient<IProductAttribute> {
  constructor() {
    super("store/product-attribute")
  }
}
