import {
  IAffiliate,
  IAffiliateRequest,
  AffiliateLink,
  AffiliateCommission,
  AffiliateDashboardResponse,
  CreateAffiliateLinkDto,
  CreateAffiliateRequestDto,
  AffiliateSettings,
} from "@/modules/types/affiliate"
import { IApiParams } from "../types"
import { BaseClient } from "./templates/BaseClient"

export class AffiliateClient extends BaseClient {
  constructor() {
    super("store/affiliate")
  }

  // ===== AFFILIATE REQUEST =====

  /**
   * Submit an affiliate request (for customers who want to become affiliates)
   */
  async submitRequest(data: CreateAffiliateRequestDto) {
    return this.post<IAffiliateRequest>("/request", data)
  }

  /**
   * Get the current customer's affiliate request status
   */
  async getMyRequest() {
    return this.get<IAffiliateRequest>("/request")
  }

  // ===== AFFILIATE DASHBOARD =====

  /**
   * Get affiliate dashboard with stats, links, and recent commissions
   */
  async getDashboard() {
    return this.get<AffiliateDashboardResponse>("/dashboard")
  }

  /**
   * Get current affiliate profile
   */
  async getProfile() {
    return this.get<IAffiliate>("/profile")
  }

  // ===== AFFILIATE LINKS =====

  /**
   * Create a new affiliate link for a product or brand
   */
  async createLink(data: CreateAffiliateLinkDto) {
    return this.post<AffiliateLink>("/links", data)
  }

  /**
   * Get all affiliate links
   */
  async getLinks(params?: IApiParams) {
    return this.get<AffiliateLink[]>("/links", { params })
  }

  /**
   * Get a single affiliate link with analytics
   */
  async getLinkAnalytics(code: string) {
    return this.get<AffiliateLink>(`/links/${code}/analytics`)
  }

  /**
   * Delete an affiliate link
   */
  async deleteLink(id: string) {
    return this.delete<{ message: string }>(`/links/${id}`)
  }

  // ===== COMMISSIONS =====

  /**
   * Get all commissions for the current affiliate
   */
  async getCommissions(params?: IApiParams & { status?: string }) {
    return this.get<AffiliateCommission[]>("/commissions", { params })
  }

  // ===== SETTINGS =====

  /**
   * Get public affiliate program settings
   */
  async getSettings() {
    return this.get<AffiliateSettings>("/settings")
  }
}
