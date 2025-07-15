import { IApiResponse } from "../types"
import { KyCrudClient } from "./templates/KyCrudClient"

export interface IRedirection {
  statusCode: number
  redirectTo: string
}

export class RedirectionClient extends KyCrudClient<IRedirection> {
  constructor() {
    super("store/redirection")
  }

  async getByPath(path: string): Promise<IApiResponse<IRedirection>> {
    const encodedPath = encodeURIComponent(path)
    return this.get<IRedirection>(`?path=${encodedPath}`)
  }
}
