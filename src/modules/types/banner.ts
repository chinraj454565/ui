import { IUser } from "./user";

export enum BannerEntity {
  CATEGORY = "CATEGORY",
  BRAND = "BRAND",
  ATTRIBUTE = "ATTRIBUTE",
  INGREDIENT = "INGREDIENT",
  PATH = "PATH",
  TAG = "TAG",
}

export enum BannerPlatform {
  BOTH = "BOTH",
  WEB = "WEB",
  APP = "APP",
}

// export interface IBanner {
//   id: string
//   image: string
//   link: string | null
//   entity: BannerEntity
//   value: string | null
//   platform: BannerPlatform
//   createdAt: Date
//   updatedAt: Date
//   deletedAt: Date | null
//   createdById: string | null
//   createdBy: IUser | null
//   entityName: string | null
// }

export interface IBanner {
  id: string;
  entityType: "category" | "brand" | "tag" | "ingredient";
  entityId: string;
  image: string;
  url: string | null;
  link?: string | null;
  platform: BannerPlatform;
  isActive: boolean;
  sortOrder: number;
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}
