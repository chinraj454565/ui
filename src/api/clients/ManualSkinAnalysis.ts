import { CrudClient } from "./templates/CrudClient"
import { ISkinAnalysis } from "@/modules/types/skinAnalysis"

export class SkinAnalysisClient extends CrudClient<ISkinAnalysis> {
  constructor() {
    super("store/skin-analysis")
  }
}
