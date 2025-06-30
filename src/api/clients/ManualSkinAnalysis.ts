import { CrudClient } from "./templates/CrudClient"
import { ISkinAnalysis } from "@/modules/types/skinAnalysis"

export class SkinAnalysisClient extends CrudClient<ISkinAnalysis> {
  constructor() {
    super("store/skin-analysis")
  }

  getAll() {
    return this.get<ISkinAnalysis[]>("/")
  }
  detail(id: string) {
    return this.get<ISkinAnalysis>(`/${id}`)
  }
}
