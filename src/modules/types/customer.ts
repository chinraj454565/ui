import { IAddress } from "./address"

export interface ICustomer {
  id: string
  firstName: string
  middleName?: string | null
  lastName: string
  email: string
  phone?: string | null
  provider?: string | null
  providerId?: string | null
  password: string
  avatarUrl?: string | null
  addresses?: IAddress[]
  metadata?: Record<string, any> | null
  createdAt: Date
  updatedAt: Date
  bannedAt?: Date | null
  bannedById?: string | null
  bannedReason?: string | null
  verifiedAt?: Date | null
}

export interface ICustomerWithReward extends ICustomer {
  loyaltyPoints: number
  rewardAccount?: {
    points: number
  }
}
