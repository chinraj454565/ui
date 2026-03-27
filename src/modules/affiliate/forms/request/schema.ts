import { z } from "zod"

export const affiliateRequestSchema = z.object({
  website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  instagramUrl: z.string()
    .min(1, "Instagram account link is required")
    .url("Please enter a valid Instagram URL")
    .refine(
      (url) => url.includes("instagram.com"),
      "Please enter a valid Instagram URL (e.g., https://instagram.com/yourprofile)"
    ),
  promotionPlatforms: z.array(
    z.object({
      platform: z.string().min(1, "Platform is required"),
      details: z.string().optional(),
    })
  ).min(1, "Select at least one promotion platform"),
  socialMediaLinks: z.array(
    z.object({
      platform: z.string().min(1, "Platform is required"),
      url: z.string().url("Please enter a valid URL"),
    })
  ).optional(),
  additionalInfo: z.string().max(1000, "Maximum 1000 characters").optional(),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms and conditions",
  }),
})

export type AffiliateRequestFormSchema = z.infer<typeof affiliateRequestSchema>

export const PROMOTION_PLATFORMS = [
  { value: "instagram", label: "Instagram" },
  { value: "youtube", label: "YouTube" },
  { value: "tiktok", label: "TikTok" },
  { value: "facebook", label: "Facebook" },
  { value: "twitter", label: "Twitter/X" },
  { value: "blog", label: "Blog/Website" },
  { value: "pinterest", label: "Pinterest" },
  { value: "telegram", label: "Telegram" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "other", label: "Other" },
]

export const SOCIAL_PLATFORMS = [
  { value: "instagram", label: "Instagram" },
  { value: "youtube", label: "YouTube" },
  { value: "tiktok", label: "TikTok" },
  { value: "facebook", label: "Facebook" },
  { value: "twitter", label: "Twitter/X" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "pinterest", label: "Pinterest" },
]
