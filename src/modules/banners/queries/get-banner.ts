// import { BannerClient } from "@/api/clients/BannerKyClient"
// import { BannerEntity } from "@/modules/types/banner"

// export const getBanner = async (entity: BannerEntity, value: string) => {
//   const banner = await new BannerClient().findByEntity(entity, value)
//   return banner
// }

import { BannerClient } from "@/api/clients/BannerKyClient";
import { BannerEntity } from "@/modules/types/banner";

type SlugBannerEntity =
  | BannerEntity.CATEGORY
  | BannerEntity.BRAND
  | BannerEntity.TAG
  | BannerEntity.INGREDIENT;

export const getBanner = async (entity: SlugBannerEntity, value: string) => {
  const banner = await new BannerClient().findByEntity(entity, value);
  return banner;
};
