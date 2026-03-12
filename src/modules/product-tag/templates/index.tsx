"use client";
import SearchBoilerplate from "@/modules/search/templates/search";
import { Anchor, Container } from "@mantine/core";
import Link from "next/link";

import { IBanner } from "@/modules/types/banner";
import { useQueryState } from "nuqs";
import type { FC } from "react";
import TagBanner from "../components/tag-banner";

export interface ITagMetadata {
  pageTitle?: string;
  pageDescription?: string;
}

export interface ITag {
  id: string;
  title: string;
  slug: string;
  description?: string;
  banners?: IBanner[];
  productCount?: number;
  metadata?: ITagMetadata;
}

interface ProductTagTemplateProps {
  tagSlug?: string;
  tag?: ITag;
  banner?: IBanner;
}

const ProductTagTemplate: FC<ProductTagTemplateProps> = ({
  tagSlug,
  tag,
  banner,
}) => {
  const [brands] = useQueryState("brands");
  const [categories] = useQueryState("categories");
  const [collections] = useQueryState("collections");
  const [attributes] = useQueryState("attributes");
  const [minPrice] = useQueryState("minPrice");
  const [maxPrice] = useQueryState("maxPrice");
  const [page] = useQueryState("page");
  const [limit] = useQueryState("limit");
  const [minRating] = useQueryState("minRating");
  const [inStock] = useQueryState("inStock");
  const [sortBy] = useQueryState("sortBy");

  // Use the provided tagSlug or fall back to the query parameter
  const currentTag = tagSlug;

  // Get display title for the tag
  const getTagTitle = (tagValue: string | null) => {
    // Use tag title if available, otherwise fallback to slug conversion
    if (tag?.title) return tag.title;
    if (!tagValue) return "Products";

    // Handle special cases
    if (tagValue === "Bestsellers") return "Best sellers";
    // if (tagValue === "Travel+Kits+%26+Minis") return "Travel kits"

    // Convert slug to title
    return tagValue.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  };

  // Breadcrumbs for slug-based routing
  const breadcrumbItems = tagSlug
    ? [
        { title: "Home", href: "/" },
        { title: "Products", href: "/search" },
        { title: getTagTitle(tagSlug), href: `/product-tag/${tagSlug}` },
      ].map((item, index) => (
        <Anchor component={Link} href={item.href} key={index}>
          {item.title}
        </Anchor>
      ))
    : null;

  return (
    <>
      {/* s */}
      {/* <Breadcrumbs mb='md'>{breadcrumbItems}</Breadcrumbs> */}
      {/* </Container>
      )} */}

      {/* {tagSlug && (
        <Container size='xl' pt='md' pb='md'>
          <div
            style={{
              fontWeight: "bold",
              textAlign: "center",
              fontSize: 24,
              marginBottom: 10,
            }}
            dangerouslySetInnerHTML={{ __html: getTagTitle(tagSlug) }}
          />

          {tag?.description && (
            <div
              style={{
                textAlign: "center",
                fontSize: 14,
                color: "#666",
                maxWidth: 600,
                margin: "0 auto",
              }}
            >
              {tag.description}
            </div>
          )}
        </Container>
      )} */}

      <SearchBoilerplate
        headerContent={
          banner ? <TagBanner banner={banner} tag={tag} /> : undefined
        }
        brands={brands}
        categories={categories}
        collections={collections}
        attributes={attributes}
        minPrice={minPrice}
        maxPrice={maxPrice}
        page={page}
        limit={limit}
        minRating={minRating}
        sortBy={sortBy}
        inStock={inStock}
        tag={currentTag}
      />
    </>
  );
};
export default ProductTagTemplate;
