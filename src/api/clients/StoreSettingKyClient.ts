import { IStoreSetting } from "@/modules/types/store-setting"
import { CrudClient } from "./templates/CrudClient"
import { KyCrudClient } from "./templates/KyCrudClient"

export class StoreSettingKyClient extends KyCrudClient<IStoreSetting> {
  constructor() {
    super("store/settings")
  }

  async rewardingModule() {
    return this.get<IStoreSetting[]>("/rewarding-module")
  }

  async storeSettings() {
    return this.get<IStoreSetting[]>("/store-settings", {
      next: {
        revalidate: 60 * 60,
        tags: ["store-settings"],
      },
    })
  }
}
