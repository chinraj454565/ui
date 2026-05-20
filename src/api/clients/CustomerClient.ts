import { AddressFormSchema } from "@/modules/account/forms/address/schema";
import { EmailFormSchema } from "@/modules/account/forms/email/schema";
import { PasswordUpdateSchema } from "@/modules/account/forms/password/schema";
import { ProfileFormSchema } from "@/modules/account/forms/profile/schema";
import { IAddress } from "@/modules/types/address";
import { ICustomer } from "@/modules/types/customer";
import { IRewardTransaction } from "@/modules/types/reward-transaction";
import { IApiParams } from "../types";
import { CrudClient } from "./templates/CrudClient";
import { PhoneFormSchema } from "@/modules/account/forms/phone/schema";

export class CustomerClient extends CrudClient<ICustomer> {
  constructor() {
    super("store/customer/me");
  }

  async getCurrentCustomer() {
    return await this.get<ICustomer>("");
  }

  async addresses() {
    return await this.get<IAddress[]>("/addresses");
  }

  async deleteAddress(addressId: string) {
    return await this.delete<IAddress>(`/addresses/${addressId}`);
  }

  async updateAddress(addressId: string, data: Partial<AddressFormSchema>) {
    return await this.put<IAddress>(`/addresses/${addressId}`, data);
  }

  async createAddress(data: AddressFormSchema) {
    return await this.post<IAddress>("/addresses", data);
  }

  async updateProfile(data: ProfileFormSchema) {
    return await this.put<ICustomer>("/profile", data);
  }

  async updateEmail(data: EmailFormSchema) {
    return await this.put<ICustomer>("/profile/email", data);
  }

  async updatePhone(data: PhoneFormSchema) {
    return await this.put<ICustomer>("/profile/phone", data);
  }

  async updatePassword(data: PasswordUpdateSchema) {
    return await this.put<ICustomer>("/profile/password", data);
  }

  async rewardTransactions(query: IApiParams) {
    return await this.get<IRewardTransaction[]>("/reward-transactions", {
      params: query,
    });
  }

  // async getCustomerOrders(id: string) {
  // 	return this.get<ICustomer>(`/${id}/orders`);
  // }

  // Add more customer-specific methods as needed
}
