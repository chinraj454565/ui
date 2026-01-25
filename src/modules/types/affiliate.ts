// Affiliate Types for Store/Customer UI

export interface IAffiliate {
  id: string
  customerId: string
  website?: string
  upiId?: string
  promotionPlatforms?: PromotionPlatform[]
  socialMediaLinks?: SocialMediaLink[]
  additionalInfo?: string
  metadata?: Record<string, any>
  createdAt: string
  updatedAt: string
}

export interface PromotionPlatform {
  platform: string
  details?: string
}

export interface SocialMediaLink {
  platform: string
  url: string
}

export interface IAffiliateRequest {
  id: string
  customerId: string
  status: AffiliateRequestStatus
  reason?: string
  website?: string
  promotionPlatforms?: PromotionPlatform[]
  socialMediaLinks?: SocialMediaLink[]
  additionalInfo?: string
  metadata?: Record<string, any>
  createdAt: string
  updatedAt: string
}

export type AffiliateRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

export interface AffiliateLink {
  id: string
  affiliateId: string
  linkType: AffiliateLinkType
  targetId: string
  code: string
  totalClicks: number
  totalOrders: number
  totalRevenue: number
  totalCommission: number
  createdAt: string
  updatedAt: string
  product?: {
    id: string
    title: string
    handle: string
    thumbnail?: string
  }
  brand?: {
    id: string
    name: string
    handle: string
    logo?: string
  }
}

export type AffiliateLinkType = 'PRODUCT' | 'BRAND'

export interface AffiliateCommission {
  id: string
  affiliateId: string
  linkId: string
  orderId: string
  orderItemId: string
  commissionType: AffiliateCommissionType
  commissionRate: number
  orderItemTotal: number
  commissionAmount: number
  commissionSource: string
  status: AffiliateCommissionStatus
  approvedAt?: string
  paidAt?: string
  createdAt: string
  link?: {
    code: string
    linkType: AffiliateLinkType
  }
  order?: {
    id: string
    displayId: number
  }
  orderItem?: {
    id: string
    product: {
      id: string
      title: string
    }
  }
}

export type AffiliateCommissionType = 'PERCENTAGE' | 'FIXED'
export type AffiliateCommissionStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'PAID'

export interface AffiliateDashboardStats {
  totalClicks: number
  totalOrders: number
  totalRevenue: number
  conversionRate: number
  pendingCommission: number
  approvedCommission: number
  paidCommission: number
}

export interface AffiliateDashboardResponse {
  affiliate: IAffiliate
  stats: AffiliateDashboardStats
  links: AffiliateLink[]
  recentCommissions: AffiliateCommission[]
}

export interface CreateAffiliateLinkDto {
  linkType: AffiliateLinkType
  targetId: string
}

export interface CreateAffiliateRequestDto {
  website?: string
  promotionPlatforms?: PromotionPlatform[]
  socialMediaLinks?: SocialMediaLink[]
  additionalInfo?: string
}

export interface AffiliateSettings {
  enabled: boolean
  defaultCommissionRate: number
  cookieDurationDays: number
  minPayoutAmount: number
  autoApprove: boolean
  repeatOrderPolicy: string
  repeatOrderWindowDays: number
}

export interface AffiliateProduct {
  id: string
  title: string
  handle: string
  thumbnail: string | null
  priceStart: number
  commissionRate: number
  commissionType: 'PERCENTAGE' | 'FIXED'
  hasCustomCommission: boolean
}

export interface AffiliateBrand {
  id: string
  title: string
  handle: string
  image: string | null
  productCount: number
  commissionRate: number
  commissionType: 'PERCENTAGE' | 'FIXED'
  hasCustomCommission: boolean
}
