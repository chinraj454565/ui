export interface IStoreSetting {
  id: string
  key: string
  value: Record<string, any> | string | boolean
  createdAt: Date
  updatedAt: Date
}

export interface ICreateStoreSetting {
  key: string
  value: Record<string, any> | string | boolean
}

export interface IUpdateStoreSetting {
  value: Record<string, any> | string | boolean
}

export type IStoreSettingKey = string

export type IStoreSettingValue = Record<string, any> | string | boolean
