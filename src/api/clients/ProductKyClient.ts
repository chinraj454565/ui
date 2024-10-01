import { IProduct } from "@/modules/types/product"
import { KyCrudClient } from "./templates/KyCrudClient"

export class ProductClient extends KyCrudClient<IProduct> {
  constructor() {
    super("store/product")
  }
}
