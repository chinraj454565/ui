import { ICustomer } from "./customer"
import { IProduct } from "./product"

enum UserListTypeEnum {
  WISHLIST,
}

export interface IUserListProduct {
  id: string
  productId: string
  product: IProduct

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
