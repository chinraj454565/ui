// src/app/product-tag/[slug]/page.tsx

import ProductTagTemplate from "@/modules/product-tag/templates"
import { kyApi } from "@/api/ky-api"
import { createMetadata } from "@/modules/seo/metadata"
import { Metadata } from "next"
import { notFound } from "next/navigation"
import type { FC } from "react"
import { Container, Title, Text, Button, Center } from "@mantine/core"
import { AiOutlineSearch } from "react-icons/ai"
import Link from "next/link"

interface ProductTagPageProps {
  params: Promise<{
    slug: string
  }>
}

export const generateMetadata = async ({
  params,
}: ProductTagPageProps): Promise<Metadata> => {
  const { slug } = await params

  try {
    const tagResponse = await kyApi.tag.findBySlug(slug)
    const tag = tagResponse?.data

    const title =
      tag?.title ||
      slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())

    return createMetadata({
      title: `${title} - Products`,
      description: tag?.description || `Browse products tagged with ${title}`,
    })
  } catch (error) {
    const title = slug
      .replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
    return createMetadata({
      title: `${title} - Products`,
      description: `Browse products tagged with ${title}`,
    })
  }
}

const ProductTagPage: FC<ProductTagPageProps> = async ({ params }) => {
  const { slug } = await params

  try {
    const tagResponse = await kyApi.tag.findBySlug(slug)
    const tag = tagResponse?.data



    const tagTitle = tag &&  tag.title || slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())

    return (
      <>
        {tag ? (
          <ProductTagTemplate
            tagSlug={slug}
            tag={tag}
            banner={tag?.banners?.[0] || undefined}
          />
        ) : (
          <Container size="sm" style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Center mb="md">
              <AiOutlineSearch size={80} color="#adb5bd" />
            </Center>
            <Title order={2} style={{ fontWeight: 700 }}>
              No products found
            </Title>
            <Text c="dimmed" size="lg" mt="sm">
              Sorry, there are no products currently available for your match
            </Text>
            <Text c="dimmed" size="md" mt="xs">
              Please check back later or explore other options.
            </Text>
            <Button
              component={Link}
              href="/search"
              mt="lg"
              variant="light"
            >
              Browse All Products
            </Button>
          </Container>
        )}
      </>
    )
  } catch (error) {
    console.error("Error fetching tag data:", error)
    return notFound()
  }
}

export default ProductTagPage