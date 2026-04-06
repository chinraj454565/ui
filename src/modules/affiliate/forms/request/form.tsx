"use client"

import { useForm, Controller, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  TextInput,
  Textarea,
  Button,
  Checkbox,
  Select,
  ActionIcon,
  Group,
  Text,
  Paper,
  Stack,
} from "@mantine/core"
import { FaPlus, FaTrash } from "react-icons/fa"
import {
  affiliateRequestSchema,
  AffiliateRequestFormSchema,
  PROMOTION_PLATFORMS,
  SOCIAL_PLATFORMS,
} from "./schema"
import { useSubmitAffiliateRequest } from "../../mutations/use-submit-affiliate-request"
import { useReapplyAffiliateRequest } from "../../mutations/use-reapply-affiliate-request"
import type { FC } from "react"
import type { IAffiliateRequest, PromotionPlatform, SocialMediaLink } from "@/modules/types/affiliate"

function parseJsonField<T>(value: unknown): T[] {
  if (!value) return []
  if (Array.isArray(value)) return value
  if (typeof value === "string") {
    try { return JSON.parse(value) } catch { return [] }
  }
  return []
}

interface AffiliateRequestFormProps {
  onSuccess?: () => void
  reapply?: boolean
  existingRequest?: IAffiliateRequest
}

const AffiliateRequestForm: FC<AffiliateRequestFormProps> = ({ onSuccess, reapply, existingRequest }) => {
  const submitRequest = useSubmitAffiliateRequest()
  const reapplyRequest = useReapplyAffiliateRequest()
  const mutation = reapply ? reapplyRequest : submitRequest

  const existingPlatforms = existingRequest
    ? parseJsonField<PromotionPlatform>(existingRequest.promotionPlatforms)
    : []
  const existingSocialLinks = existingRequest
    ? parseJsonField<SocialMediaLink>(existingRequest.socialMediaLinks)
    : []
  const existingInstagram = existingSocialLinks.find(l => l.platform === "instagram")

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AffiliateRequestFormSchema>({
    resolver: zodResolver(affiliateRequestSchema),
    defaultValues: {
      website: existingRequest?.website || "",
      instagramUrl: existingInstagram?.url || "",
      promotionPlatforms: existingPlatforms.length > 0
        ? existingPlatforms.map(p => ({ platform: p.platform, details: p.details || "" }))
        : [{ platform: "", details: "" }],
      socialMediaLinks: existingSocialLinks
        .filter(l => l.platform !== "instagram")
        .map(l => ({ platform: l.platform, url: l.url })),
      additionalInfo: existingRequest?.additionalInfo || "",
      acceptTerms: false,
    },
  })

  const {
    fields: platformFields,
    append: appendPlatform,
    remove: removePlatform,
  } = useFieldArray({
    control,
    name: "promotionPlatforms",
  })

  const {
    fields: socialFields,
    append: appendSocial,
    remove: removeSocial,
  } = useFieldArray({
    control,
    name: "socialMediaLinks",
  })

  const onSubmit = async (data: AffiliateRequestFormSchema) => {
    const { acceptTerms, instagramUrl, ...requestData } = data

    // Merge Instagram URL into social media links
    const instagramLink = { platform: "instagram", url: instagramUrl }
    const otherSocialLinks = requestData.socialMediaLinks?.filter(
      s => s.platform && s.url && s.platform !== "instagram"
    ) || []

    // Clean up empty values
    const cleanData = {
      ...requestData,
      website: requestData.website || undefined,
      promotionPlatforms: requestData.promotionPlatforms.filter(p => p.platform),
      socialMediaLinks: [instagramLink, ...otherSocialLinks],
      additionalInfo: requestData.additionalInfo || undefined,
    }

    mutation.mutate(cleanData, {
      onSuccess: () => {
        onSuccess?.()
      },
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Website */}
      <Controller
        name="website"
        control={control}
        render={({ field }) => (
          <TextInput
            {...field}
            label="Website/Blog URL"
            placeholder="https://your-website.com"
            description="Your website or blog URL (optional)"
            error={errors.website?.message}
          />
        )}
      />

      {/* Instagram Account */}
      <Controller
        name="instagramUrl"
        control={control}
        render={({ field }) => (
          <TextInput
            {...field}
            label="Instagram Account Link"
            placeholder="https://instagram.com/yourprofile"
            description="Your Instagram profile URL (required)"
            error={errors.instagramUrl?.message}
            withAsterisk
          />
        )}
      />

      {/* Promotion Platforms */}
      <div>
        <Text size="sm" fw={500} mb="xs">
          How will you promote Beauty Barn? *
        </Text>
        <Stack gap="sm">
          {platformFields.map((field, index) => (
            <Paper key={field.id} p="sm" withBorder>
              <Group align="flex-start">
                <div className="flex-1 space-y-2">
                  <Controller
                    name={`promotionPlatforms.${index}.platform`}
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        placeholder="Select platform"
                        data={PROMOTION_PLATFORMS}
                        error={errors.promotionPlatforms?.[index]?.platform?.message}
                      />
                    )}
                  />
                  <Controller
                    name={`promotionPlatforms.${index}.details`}
                    control={control}
                    render={({ field }) => (
                      <TextInput
                        {...field}
                        placeholder="Details (e.g., follower count, niche)"
                        size="xs"
                      />
                    )}
                  />
                </div>
                {platformFields.length > 1 && (
                  <ActionIcon
                    color="red"
                    variant="subtle"
                    onClick={() => removePlatform(index)}
                  >
                    <FaTrash size={14} />
                  </ActionIcon>
                )}
              </Group>
            </Paper>
          ))}
        </Stack>
        {errors.promotionPlatforms?.message && (
          <Text c="red" size="xs" mt="xs">
            {errors.promotionPlatforms.message}
          </Text>
        )}
        <Button
          variant="subtle"
          size="xs"
          leftSection={<FaPlus size={12} />}
          onClick={() => appendPlatform({ platform: "", details: "" })}
          mt="sm"
        >
          Add another platform
        </Button>
      </div>

      {/* Social Media Links */}
      <div>
        <Text size="sm" fw={500} mb="xs">
          Social Media Links (Optional)
        </Text>
        <Stack gap="sm">
          {socialFields.map((field, index) => (
            <Paper key={field.id} p="sm" withBorder>
              <Group align="flex-start">
                <div className="flex-1 grid grid-cols-2 gap-2">
                  <Controller
                    name={`socialMediaLinks.${index}.platform`}
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        placeholder="Platform"
                        data={SOCIAL_PLATFORMS}
                        error={errors.socialMediaLinks?.[index]?.platform?.message}
                      />
                    )}
                  />
                  <Controller
                    name={`socialMediaLinks.${index}.url`}
                    control={control}
                    render={({ field }) => (
                      <TextInput
                        {...field}
                        placeholder="Profile URL"
                        error={errors.socialMediaLinks?.[index]?.url?.message}
                      />
                    )}
                  />
                </div>
                <ActionIcon
                  color="red"
                  variant="subtle"
                  onClick={() => removeSocial(index)}
                >
                  <FaTrash size={14} />
                </ActionIcon>
              </Group>
            </Paper>
          ))}
        </Stack>
        <Button
          variant="subtle"
          size="xs"
          leftSection={<FaPlus size={12} />}
          onClick={() => appendSocial({ platform: "", url: "" })}
          mt="sm"
        >
          Add social media link
        </Button>
      </div>

      {/* Additional Info */}
      <Controller
        name="additionalInfo"
        control={control}
        render={({ field }) => (
          <Textarea
            {...field}
            label="Additional Information"
            placeholder="Tell us more about yourself and how you plan to promote Beauty Barn..."
            description="Any additional details that might help us review your application"
            rows={4}
            error={errors.additionalInfo?.message}
          />
        )}
      />

      {/* Terms Acceptance */}
      <Controller
        name="acceptTerms"
        control={control}
        render={({ field: { value, onChange, ...field } }) => (
          <Checkbox
            {...field}
            checked={value}
            onChange={(e) => onChange(e.currentTarget.checked)}
            label={
              <Text size="sm">
                I agree to the{" "}
                <a href="/pages/affiliate-terms" className="text-primary underline" target="_blank">
                  Affiliate Program Terms & Conditions
                </a>
              </Text>
            }
            error={errors.acceptTerms?.message}
          />
        )}
      />

      {/* Submit Button */}
      <Button
        type="submit"
        fullWidth
        loading={mutation.isPending}
        className="bg-primary hover:bg-primary/90"
      >
        {reapply ? "Resubmit Application" : "Submit Application"}
      </Button>
    </form>
  )
}

export default AffiliateRequestForm
