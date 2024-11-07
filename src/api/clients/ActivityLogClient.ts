import {
  CustomerActivityEnum,
  IActivityLog,
} from "@/modules/types/activity-log"
import { CrudClient } from "./templates/CrudClient"

export class ActivityLogClient extends CrudClient<IActivityLog> {
  constructor() {
    super("store/activity-log")
  }

  async create(data: {
    activity: CustomerActivityEnum
    data: Record<string, any>
  }) {
    return await this.post<IActivityLog>("", {
      activity: data.activity,
      data: data.data,
    })
  }
}
