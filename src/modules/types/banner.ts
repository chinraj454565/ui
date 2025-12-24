import { IUser } from "./user"

export enum BannerEntity {
  CATEGORY = "CATEGORY",
  BRAND = "BRAND",
  ATTRIBUTE = "ATTRIBUTE",
  INGREDIENT = "INGREDIENT",
  PATH = "PATH",
  TAG = "TAG",
}

export interface IBanner {
  id: string
  image: string
  link: string | null
  entity: BannerEntity
  value: string | null
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  createdById: string | null
  createdBy: IUser | null
  entityName: string | null
}
