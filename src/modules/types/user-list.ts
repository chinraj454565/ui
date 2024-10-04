import { ICustomer } from "./customer"
import { IProduct, IProductVariant } from "./product"

enum UserListTypeEnum {
  WISHLIST,
}

export interface IUserListProduct {
  id: string
  productId: string
  product: IProduct

  variant: IProductVariant
  variantId: string

  createdAt: Date
  updatedAt: Date
}

export interface IUserList {
  id: string
  title: string
  description: string
  type: UserListTypeEnum
  createdAt: Date
  updatedAt: Date
  deletedAt: Date

  customerId: string
  customer: ICustomer

  products: IUserListProduct[]
}
