import { BannerClient } from "@/api/clients/BannerKyClient";
import { CatalogBannerEntity } from "@/modules/types/banner";

export const getBanner = async (entity: CatalogBannerEntity, value: string) => {
  const banner = await new BannerClient().findByEntity(entity, value);
  return banner;
};
