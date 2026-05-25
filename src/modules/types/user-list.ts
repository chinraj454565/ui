// import { ICustomer } from "./customer"
// import { IProduct, IProductVariant } from "./product"

// enum UserListTypeEnum {
//   WISHLIST,
// }

// export interface IUserListProduct {
//   id: string
//   productId: string
//   product: IProduct

//   variant: IProductVariant
//   variantId: string

//   createdAt: Date
//   updatedAt: Date
// }

// export interface IUserList {
//   id: string
//   title: string
//   description: string
//   type: UserListTypeEnum
//   createdAt: Date
//   updatedAt: Date
//   deletedAt: Date

//   customerId: string
//   customer: ICustomer

//   products: IUserListProduct[]
// }

import { ICustomer } from "./customer";

enum UserListTypeEnum {
  WISHLIST,
}

export interface IUserListProduct {
  id: string;
  variantId: string;
  productId: string;
  vendorId: string;
  productName: string;
  variantName: string | null;
  thumbnail: string | null;
  currentPrice: number | null;
  regularPrice: number | null;
  specialPrice: number | null;
  isInStock: boolean;
  addedAt: string;
}

export interface IUserList {
  id: string;
  title: string;
  description: string;
  type: UserListTypeEnum;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
  customerId: string;
  customer: ICustomer;
  products: IUserListProduct[];
}
