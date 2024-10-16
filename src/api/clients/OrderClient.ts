import { FindAllOrderParams } from "@/modules/account/queries/use-orders"
import { IOrder } from "@/modules/types/order"
import { CrudClient } from "./templates/CrudClient"

export class OrderClient extends CrudClient<IOrder> {
  constructor() {
    super("store/order")
  }

  all(params: FindAllOrderParams) {
    return this.get<IOrder[]>("/", { params })
  }
}
