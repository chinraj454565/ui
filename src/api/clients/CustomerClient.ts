// import { AddressFormSchema } from "@/modules/account/forms/address/schema";
// import { EmailFormSchema } from "@/modules/account/forms/email/schema";
// import { PasswordUpdateSchema } from "@/modules/account/forms/password/schema";
// import { ProfileFormSchema } from "@/modules/account/forms/profile/schema";
// import { IAddress } from "@/modules/types/address";
// import { ICustomer } from "@/modules/types/customer";
// import { IRewardTransaction } from "@/modules/types/reward-transaction";
// import { IApiParams } from "../types";
// import { CrudClient } from "./templates/CrudClient";
// import { PhoneFormSchema } from "@/modules/account/forms/phone/schema";

// export class CustomerClient extends CrudClient<ICustomer> {
//   constructor() {
//     super("store/customer/me");
//   }

//   async getCurrentCustomer() {
//     return await this.get<ICustomer>("");
//   }

//   async addresses() {
//     return await this.get<IAddress[]>("/addresses");
//   }

//   async deleteAddress(addressId: string) {
//     return await this.delete<IAddress>(`/addresses/${addressId}`);
//   }

//   async updateAddress(addressId: string, data: Partial<AddressFormSchema>) {
//     return await this.put<IAddress>(`/addresses/${addressId}`, data);
//   }

//   async createAddress(data: AddressFormSchema) {
//     return await this.post<IAddress>("/addresses", data);
//   }

//   async updateProfile(data: ProfileFormSchema) {
//     return await this.put<ICustomer>("/profile", data);
//   }

//   async updateEmail(data: EmailFormSchema) {
//     return await this.put<ICustomer>("/profile/email", data);
//   }

//   async updatePhone(data: PhoneFormSchema) {
//     return await this.put<ICustomer>("/profile/phone", data);
//   }

//   async updatePassword(data: PasswordUpdateSchema) {
//     return await this.put<ICustomer>("/profile/password", data);
//   }

//   async rewardTransactions(query: IApiParams) {
//     return await this.get<IRewardTransaction[]>("/reward-transactions", {
//       params: query,
//     });
//   }

//   // async getCustomerOrders(id: string) {
//   // 	return this.get<ICustomer>(`/${id}/orders`);
//   // }

//   // Add more customer-specific methods as needed
// }

import { AddressFormSchema } from "@/modules/account/forms/address/schema";
import { EmailFormSchema } from "@/modules/account/forms/email/schema";
import { PasswordUpdateSchema } from "@/modules/account/forms/password/schema";
import { ProfileFormSchema } from "@/modules/account/forms/profile/schema";
import { PhoneFormSchema } from "@/modules/account/forms/phone/schema";
import { IAddress } from "@/modules/types/address";
import { ICustomer } from "@/modules/types/customer";
import { IRewardTransaction } from "@/modules/types/reward-transaction";
import { AxiosResponse } from "axios";
import { af } from "../fetcher";
import { IApiParams, IApiResponse } from "../types";
import { CrudClient } from "./templates/CrudClient";

type StoreAddressResponseDto = {
  id: string;
  firstName: string;
  lastName: string;
  fullAddress: string;
  city: string;
  pincode: string;
  state: string;
  phone: string;
  country: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
};

type StoreAddressPayload = {
  firstName?: string;
  lastName?: string;
  fullAddress?: string;
  city?: string;
  pincode?: string;
  state?: string;
  phone?: string;
  country?: string;
  isDefault?: boolean;
};

const mapStoreAddressToAddress = (
  address: StoreAddressResponseDto,
): IAddress => ({
  id: address.id,
  firstName: address.firstName,
  lastName: address.lastName,
  street: address.fullAddress,
  city: address.city,
  countryCode: address.country,
  state: address.state,
  zipCode: address.pincode,
  phone: address.phone.replace(/\D/g, ""),
  metadata: {
    fullAddress: address.fullAddress,
    pincode: address.pincode,
    country: address.country,
    createdAt: address.createdAt,
    updatedAt: address.updatedAt,
  },
  isDefault: address.isDefault,
});

const mapAddressFormToStorePayload = (
  data: Partial<AddressFormSchema>,
): StoreAddressPayload => {
  const payload: StoreAddressPayload = {};

  if (data.firstName !== undefined) payload.firstName = data.firstName;
  if (data.lastName !== undefined) payload.lastName = data.lastName;
  if (data.street !== undefined) payload.fullAddress = data.street;
  if (data.city !== undefined) payload.city = data.city;
  if (data.zipCode !== undefined) payload.pincode = data.zipCode;
  if (data.state !== undefined) payload.state = data.state;
  if (data.phone !== undefined) payload.phone = data.phone.replace(/\D/g, "");
  if (data.countryCode !== undefined) payload.country = data.countryCode;
  if (data.isDefault !== undefined) payload.isDefault = data.isDefault;

  return payload;
};

const adaptAddressResponse = (
  response: AxiosResponse<IApiResponse<StoreAddressResponseDto>>,
): AxiosResponse<IApiResponse<IAddress>> => {
  return {
    ...response,
    data: {
      ...response.data,
      data: response.data.data
        ? mapStoreAddressToAddress(response.data.data)
        : null,
    },
  };
};

const adaptAddressListResponse = (
  response: AxiosResponse<IApiResponse<StoreAddressResponseDto[]>>,
): AxiosResponse<IApiResponse<IAddress[]>> => {
  return {
    ...response,
    data: {
      ...response.data,
      data: Array.isArray(response.data.data)
        ? response.data.data.map(mapStoreAddressToAddress)
        : [],
      meta: response.data.meta ?? response.data.metadata,
    },
  };
};

export class CustomerClient extends CrudClient<ICustomer> {
  constructor() {
    super("store/customer/me");
  }

  private storeAddressPath(path = "") {
    return `/store/addresses${path}`;
  }

  async getCurrentCustomer() {
    return await this.get<ICustomer>("");
  }

  async addresses(
    params?: Pick<IApiParams, "page" | "limit">,
  ): Promise<AxiosResponse<IApiResponse<IAddress[]>>> {
    const response = await af.get<IApiResponse<StoreAddressResponseDto[]>>(
      this.storeAddressPath(),
      { params },
    );

    return adaptAddressListResponse(response);
  }

  async getAddressById(
    addressId: string,
  ): Promise<AxiosResponse<IApiResponse<IAddress>>> {
    const response = await af.get<IApiResponse<StoreAddressResponseDto>>(
      this.storeAddressPath(`/${addressId}`),
    );

    return adaptAddressResponse(response);
  }

  async createAddress(
    data: AddressFormSchema,
  ): Promise<AxiosResponse<IApiResponse<IAddress>>> {
    const response = await af.post<IApiResponse<StoreAddressResponseDto>>(
      this.storeAddressPath(),
      mapAddressFormToStorePayload(data),
    );

    if (
      data.isDefault &&
      response.data.data?.id &&
      !response.data.data.isDefault
    ) {
      return this.setDefaultAddress(response.data.data.id);
    }

    return adaptAddressResponse(response);
  }

  async updateAddress(
    addressId: string,
    data: Partial<AddressFormSchema>,
  ): Promise<AxiosResponse<IApiResponse<IAddress>>> {
    const response = await af.patch<IApiResponse<StoreAddressResponseDto>>(
      this.storeAddressPath(`/${addressId}`),
      mapAddressFormToStorePayload(data),
    );

    if (
      data.isDefault &&
      response.data.data?.id &&
      !response.data.data.isDefault
    ) {
      return this.setDefaultAddress(response.data.data.id);
    }

    return adaptAddressResponse(response);
  }

  async deleteAddress(addressId: string) {
    return await af.delete(this.storeAddressPath(`/${addressId}`));
  }

  async setDefaultAddress(
    addressId: string,
  ): Promise<AxiosResponse<IApiResponse<IAddress>>> {
    const response = await af.post<IApiResponse<StoreAddressResponseDto>>(
      this.storeAddressPath(`/${addressId}/default`),
    );

    return adaptAddressResponse(response);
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
}
