import { IApiParams } from "../types";
import { BaseClient } from "./templates/BaseClient";

export type StoreRewardBalance = {
  available: number;
  pending: number;
  expiringSoonPoints: number;
  expiringSoonAt: string | null;
};

export type StoreRewardHistoryItem = {
  id: string;
  entryType: "earn" | "redeem" | "expire" | "adjustment" | string;
  points: number;
  sourceType: string;
  reason: string | null;
  expiresAt: string | null;
  createdAt: string;
};

export class StoreRewardClient extends BaseClient {
  constructor() {
    super("store/rewards");
  }

  async balance() {
    return this.get<StoreRewardBalance>("/balance");
  }

  async history(params: IApiParams = {}) {
    return this.get<StoreRewardHistoryItem[]>("/history", {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 20,
      },
    });
  }
}
