import { ICustomer } from "./customer"

export interface ISession {
  customer: ICustomer & {
    iat: number
    exp: number
  }
}
