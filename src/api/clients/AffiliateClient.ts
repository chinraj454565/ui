import {
  IAffiliate,
  IAffiliateRequest,
  AffiliateLink,
  AffiliateCommission,
  AffiliateDashboardResponse,
  CreateAffiliateLinkDto,
  CreateAffiliateRequestDto,
  AffiliateSettings,
  AffiliateProduct,
  AffiliateBrand,
} from "@/modules/types/affiliate"
import { IApiParams, IApiResponse } from "../types"
import { BaseClient } from "./templates/BaseClient"
import { af } from "../fetcher"

export class AffiliateClient extends BaseClient {
  constructor() {
    super("store/affiliate")
  }

  // ===== AFFILIATE REQUEST =====

  /**
   * Submit an affiliate request (for customers who want to become affiliates)
   * Note: This uses a different endpoint path (/store/affiliate-request)
   */
  async submitRequest(data: CreateAffiliateRequestDto) {
    return af.post<IApiResponse<IAffiliateRequest>>("/store/affiliate-request", data)
  }

  /**
   * Get the current customer's affiliate request status
   */
  async getMyRequest() {
    return this.get<IAffiliateRequest>("/my-request")
  }

  /**
   * Reapply after a rejected affiliate request
   */
  async reapplyRequest(data: CreateAffiliateRequestDto) {
    return af.put<IApiResponse<IAffiliateRequest>>("/store/affiliate-request/reapply", data)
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

  /**
   * Update affiliate profile (including UPI ID)
   */
  async updateProfile(data: { upiId?: string }) {
    return this.put<IAffiliate>("/profile", data)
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

  // ===== PRODUCTS & BRANDS FOR LINK CREATION =====

  /**
   * Get products with their commission rates for affiliate link creation
   */
  async getProductsForAffiliate(params?: IApiParams & { search?: string }) {
    return this.get<AffiliateProduct[]>("/products", { params })
  }

  /**
   * Get brands with their commission rates for affiliate link creation
   */
  async getBrandsForAffiliate(params?: IApiParams & { search?: string }) {
    return this.get<AffiliateBrand[]>("/brands", { params })
  }

  // ===== TRACKING =====

  /**
   * Track an affiliate link click
   */
  async trackClick(code: string) {
    return this.get<{ redirectUrl: string; affiliateLinkCode: string }>(`/track/${code}`)
  }

  /**
   * Set affiliate link code on cart for commission tracking
   */
  async setCartAffiliateLink(cartId: string, linkCode: string) {
    return this.post<{ message: string }>(`/cart/${cartId}/link`, { linkCode })
  }
}
