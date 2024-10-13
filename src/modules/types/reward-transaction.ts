export enum RewardTransactionType {
  ADD = "ADD",
  REMOVE = "REMOVE",
}

export interface IRewardTransaction {
  id: string
  customerRewardAccountId: string
  points: number
  type: RewardTransactionType
  orderId: string | null
  productReviewId: string | null
  expiresAt: Date | null
  createdAt: Date
  updatedAt: Date
  reason: string | null
}

export interface ICustomerRewardAccount {
  id: string
  customerId: string
  points: number
  createdAt: Date
  updatedAt: Date
}

export interface IRewardTransactionCreate {
  customerRewardAccountId: string
  points: number
  type: RewardTransactionType
  orderId?: string
  productReviewId?: string
  expiresAt?: Date
  reason?: string
}

export interface IRewardTransactionUpdate {
  points?: number
  type?: RewardTransactionType
  orderId?: string
  productReviewId?: string
  expiresAt?: Date
  reason?: string
}

export interface ICustomerRewardAccountCreate {
  customerId: string
  points?: number
}

export interface ICustomerRewardAccountUpdate {
  points?: number
}
