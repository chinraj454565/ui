import { ICustomer } from "./customer"

export interface IBetterAuthUser {
  id: string
  email: string
  name: string
  emailVerified: boolean
  image?: string | null
  createdAt: string
  updatedAt: string
  // server may attach additional fields (firstName, lastName, phone, rewardAccount, ...)
  [key: string]: any
}

export interface IBetterAuthSession {
  id: string
  userId: string
  token: string
  expiresAt: string
  ipAddress?: string | null
  userAgent?: string | null
}

export interface ISession {
  user: IBetterAuthUser
  session: IBetterAuthSession
  // legacy alias used across the app; populated from `user`
  customer: ICustomer & {
    rewardAccount?: { points: number }
    iat?: number
    exp?: number
  }
}

export interface IAccountStatus {
  isDeleted: boolean
  expirationDate?: string
  customer?: ICustomer
}
