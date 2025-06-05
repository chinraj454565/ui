import { IStoreSetting } from "@/modules/types/store-setting"
import { CrudClient } from "./templates/CrudClient"

export class StoreSettingClient extends CrudClient<IStoreSetting> {
  constructor() {
    super("store/settings")
  }

  async rewardingModule() {
    return this.get<IStoreSetting[]>("/rewarding-module")
  }
}
