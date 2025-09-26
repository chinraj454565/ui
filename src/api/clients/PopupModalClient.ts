import { KyBaseClient } from "./templates/KyBaseClient";
import type { IApiResponse } from "../types";

export type UIPopupModal = {
  id: string;
  title: string;
  asset: string;
  link?: string;
  status: "ACTIVE" | "INACTIVE";
  platform: "WEB" | "MOBILE";
  createdAt: string;
  updatedAt: string;
};

export class PopupModalClient extends KyBaseClient {
  constructor() {
    super("store/popup-modal");
  }

  async getActive(
    platform: "WEB" | "MOBILE" = "WEB"
  ): Promise<IApiResponse<UIPopupModal>> {
    return this.get<UIPopupModal>(`/active/${platform}`, {
      // Next.js fetch cache options (ISR)
      next: {
        revalidate: 3600,
        tags: ["popup-modal"],
      },
    });
  }
}
