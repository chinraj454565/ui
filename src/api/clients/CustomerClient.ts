import { EmailFormSchema } from "@/modules/account/forms/email/schema"
import { PasswordUpdateSchema } from "@/modules/account/forms/password/schema"
import { ProfileFormSchema } from "@/modules/account/forms/profile/schema"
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

  async updateProfile(data: ProfileFormSchema) {
    return await this.put<ICustomer>("/profile", data)
  }

  async updateEmail(data: EmailFormSchema) {
    return await this.put<ICustomer>("/profile/email", data)
  }

  async updatePassword(data: PasswordUpdateSchema) {
    return await this.put<ICustomer>("/profile/password", data)
  }

  // async getCustomerOrders(id: string) {
  // 	return this.get<ICustomer>(`/${id}/orders`);
  // }

  // Add more customer-specific methods as needed
}
