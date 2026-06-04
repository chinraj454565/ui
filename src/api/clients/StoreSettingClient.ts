import { IStoreSetting } from "@/modules/types/store-setting";
import { CrudClient } from "./templates/CrudClient";
import {
  IStorefrontSettingValue,
  IStorefrontSettings,
  IStorefrontSettingsGroup,
} from "@/modules/types/storefront-settings";

export class StoreSettingClient extends CrudClient<IStoreSetting> {
  constructor() {
    super("store/settings");
  }

  async rewardingModule() {
    return this.get<IStoreSetting[]>("/rewarding-module");
  }

  //store-setting api implementation
  async publicSettings() {
    return this.get<IStorefrontSettings>("");
  }

  async publicSettingsGroup(group: string) {
    return this.get<IStorefrontSettingsGroup>(`/${encodeURIComponent(group)}`);
  }

  async publicSettingValue(group: string, key: string) {
    return this.get<IStorefrontSettingValue>(
      `/${encodeURIComponent(group)}/${encodeURIComponent(key)}`,
    );
  }
}
