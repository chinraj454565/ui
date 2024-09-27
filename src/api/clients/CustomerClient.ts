import { ICreateAddress } from "@/modules/types/cart"
import { ICustomer } from "@/modules/types/customer"
import { CrudClient } from "./templates/CrudClient"

export class CustomerClient extends CrudClient<ICustomer> {
  constructor() {
    super("store/customer/me")
  }

  async getCurrentCustomer() {
    return await this.get<ICustomer>("")
  }

  async deleteAddress(addressId: string) {
    return await this.delete<ICustomer>(`/addresses/${addressId}`)
  }

  async updateAddress(addressId: string, data: Partial<ICreateAddress>) {
    return await this.put<ICustomer>(`/addresses/${addressId}`, data)
  }

  async createAddress(data: ICreateAddress) {
    return await this.post<ICustomer>("/addresses", data)
  }

  // async getCustomerOrders(id: string) {
  // 	return this.get<ICustomer>(`/${id}/orders`);
  // }

  // Add more customer-specific methods as needed
}
