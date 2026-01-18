"use client"

import { Modal, Button, Select, TextInput, Stack, Text, Tabs, Loader, Center } from "@mantine/core"
import { useState } from "react"
import type { FC } from "react"
import { useCreateAffiliateLink } from "../mutations/use-create-affiliate-link"
import { AffiliateLinkType } from "@/modules/types/affiliate"
import { useQuery } from "@tanstack/react-query"
import { api } from "@/api"

interface CreateLinkModalProps {
  opened: boolean
  onClose: () => void
}

const CreateLinkModal: FC<CreateLinkModalProps> = ({ opened, onClose }) => {
  const [linkType, setLinkType] = useState<AffiliateLinkType>("PRODUCT")
  const [targetId, setTargetId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const createLink = useCreateAffiliateLink()

  // Fetch products for selection
  const { data: products, isLoading: productsLoading } = useQuery({
    queryKey: ["products", "affiliate", searchQuery],
    queryFn: async () => {
      const response = await api.product.all({
        limit: 20,
        search: searchQuery || undefined,
      })
      return response.data.data
    },
    enabled: linkType === "PRODUCT" && opened,
  })

  // Fetch brands for selection
  const { data: brands, isLoading: brandsLoading } = useQuery({
    queryKey: ["brands", "affiliate"],
    queryFn: async () => {
      const response = await api.brand.all({ limit: 50 })
      return response.data.data
    },
    enabled: linkType === "BRAND" && opened,
  })

  const handleSubmit = () => {
    if (!targetId) return

    createLink.mutate(
      { linkType, targetId },
      {
        onSuccess: () => {
          setTargetId(null)
          setSearchQuery("")
          onClose()
        },
      }
    )
  }

  const handleClose = () => {
    setTargetId(null)
    setSearchQuery("")
    onClose()
  }

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Create Affiliate Link"
      size="md"
    >
      <Stack gap="md">
        <Tabs value={linkType} onChange={(v) => setLinkType(v as AffiliateLinkType)}>
          <Tabs.List grow>
            <Tabs.Tab value="PRODUCT">Product Link</Tabs.Tab>
            <Tabs.Tab value="BRAND">Brand Link</Tabs.Tab>
          </Tabs.List>
        </Tabs>

        {linkType === "PRODUCT" && (
          <>
            <TextInput
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {productsLoading ? (
              <Center py="md">
                <Loader size="sm" />
              </Center>
            ) : (
              <Select
                label="Select Product"
                placeholder="Choose a product"
                value={targetId}
                onChange={setTargetId}
                data={
                  products?.map((p: any) => ({
                    value: p.id,
                    label: p.title,
                  })) || []
                }
                searchable
                nothingFoundMessage="No products found"
              />
            )}
            <Text size="xs" c="dimmed">
              Create a link for a specific product. You&apos;ll earn commission when
              someone purchases this product through your link.
            </Text>
          </>
        )}

        {linkType === "BRAND" && (
          <>
            {brandsLoading ? (
              <Center py="md">
                <Loader size="sm" />
              </Center>
            ) : (
              <Select
                label="Select Brand"
                placeholder="Choose a brand"
                value={targetId}
                onChange={setTargetId}
                data={
                  brands?.map((b: any) => ({
                    value: b.id,
                    label: b.name,
                  })) || []
                }
                searchable
                nothingFoundMessage="No brands found"
              />
            )}
            <Text size="xs" c="dimmed">
              Create a link for an entire brand. You&apos;ll earn commission when
              someone purchases any product from this brand through your link.
            </Text>
          </>
        )}

        <Button
          onClick={handleSubmit}
          loading={createLink.isPending}
          disabled={!targetId}
          className="bg-primary"
        >
          Create Link
        </Button>
      </Stack>
    </Modal>
  )
}

export default CreateLinkModal
