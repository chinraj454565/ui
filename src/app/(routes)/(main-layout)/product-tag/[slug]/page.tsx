// src/app/product-tag/[slug]/page.tsx

import ProductTagTemplate from "@/modules/product-tag/templates";
import { kyApi } from "@/api/ky-api";
import { createMetadata } from "@/modules/seo/metadata";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import type { FC } from "react";
import { Container, Title, Text, Button, Center } from "@mantine/core";
import { AiOutlineSearch } from "react-icons/ai";
import Link from "next/link";
import { getBanner } from "@/modules/banners/queries/get-banner";
import { BannerEntity } from "@/modules/types/banner";
import CategoryBanner from "@/modules/categories/components/banner";
import CategoryDetail from "@/modules/categories/components/category-detail";
import TagDetail from "@/modules/product-tag/components/tag-detail";

interface ProductTagPageProps {
  params: Promise<{
    slug: string;
    handler: string;
  }>;
}

export const generateMetadata = async ({
  params,
}: ProductTagPageProps): Promise<Metadata> => {
  const { slug } = await params;

  try {
    const tagResponse = await kyApi.tag.findBySlug(slug);
    const tag = tagResponse?.data;

    const title =
      tag?.title ||
      slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

    return createMetadata({
      title: `${title} - Products`,
      description: tag?.description || `Browse products tagged with ${title}`,
    });
  } catch (error) {
    const title = slug
      .replace(/-/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());
    return createMetadata({
      title: `${title} - Products`,
      description: `Browse products tagged with ${title}`,
    });
  }
};

const ProductTagPage: FC<ProductTagPageProps> = async ({ params }) => {
  const resolvedParams = await params;
  const { slug, handler } = resolvedParams;

  try {
    const tagResponse = await kyApi.tag.findBySlug(slug);
    const tag = tagResponse?.data;

    // const { handler } = params;
    const bannerResponse = await getBanner(BannerEntity.TAG, slug);
    const banner = bannerResponse.data;
    console.log("Category page, banner", bannerResponse);

    const tagTitle =
      (tag && tag.title) ||
      slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

    return (
      <>
        <TagDetail
          title={
            tag?.metadata?.pageTitle ||
            tag?.title ||
            slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
          }
          description={tag?.metadata?.pageDescription || tag?.description}
        />

        {Array?.isArray(banner) && banner?.length > 0 && (
          <CategoryBanner banner={banner ?? []} />
        )}
        {tag ? (
          <ProductTagTemplate
            tagSlug={slug}
            tag={tag}
            // banner={tag?.banners?.[0] || undefined}
          />
        ) : (
          <Container
            size="sm"
            style={{ textAlign: "center", marginTop: "3rem" }}
          >
            <Center mb="md">
              <AiOutlineSearch size={80} color="#9bb2c9ff" />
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
            <Button component={Link} href="/search" mt="lg" variant="light">
              Browse All Products
            </Button>
          </Container>
        )}
      </>
    );
  } catch (error) {
    console.error("Error fetching tag data:", error);
    return notFound();
  }
};

export default ProductTagPage;
