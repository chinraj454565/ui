import { ICustomer } from "./customer"

export interface ISession {
  customer: ICustomer & {
    rewardAccount: {
      points: number
    }
    iat: number
    exp: number
  }
}

export interface IAccountStatus {
  isDeleted: boolean
  expirationDate?: string
  customer?: ICustomer
}
