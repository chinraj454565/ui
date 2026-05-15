import { IUser } from "./user"

export enum BannerEntity {
  CATEGORY = "category",
  BRAND = "brand",
  ATTRIBUTE = "attribute",
  INGREDIENT = "ingredient",
  PATH = "path",
  TAG = "tag",
}

export enum BannerPlatform {
  BOTH = "BOTH",
  WEB = "WEB",
  APP = "APP",
}

export interface IBanner {
  id: string
  image: string
  link: string | null
  entity: BannerEntity
  value: string | null
  platform: BannerPlatform
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  createdById: string | null
  createdBy: IUser | null
  entityName: string | null
}
