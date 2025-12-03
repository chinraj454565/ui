"use client";
import SearchBoilerplate from "@/modules/search/templates/search";
import { Anchor, Breadcrumbs, Divider, Spoiler } from "@mantine/core";
import Link from "next/link";
import { useQueryState } from "nuqs";
import { type FC } from "react";
import { LuChevronRight } from "react-icons/lu";
import { useIngredient } from "../queries/use-ingredient";
import IngredientBanner from "../components/banner";

interface IngredientTemplateProps {
  handler: string;
}

const IngredientTemplate: FC<IngredientTemplateProps> = ({ handler }) => {
  const [collections] = useQueryState("collections");
  const [attributes] = useQueryState("attributes");
  const [minPrice] = useQueryState("minPrice");
  const [maxPrice] = useQueryState("maxPrice");
  const [page] = useQueryState("page");
  const [limit] = useQueryState("limit");
  const [minRating] = useQueryState("minRating");
  const [brands] = useQueryState("brands");
  const [categories] = useQueryState("categories");
  const [sortBy] = useQueryState("sortBy");

  const { ingredient, isLoading } = useIngredient(handler);

  console.log("ingredient", ingredient);

  return (
    <>
      {ingredient?.banners && ingredient?.banners?.length > 0 && (
        <IngredientBanner banners={ingredient?.banners} />
      )}
      <div className="container mb-10">
        <div className="my-5">
          <Breadcrumbs
            separator={<LuChevronRight size={16} />}
            classNames={{
              root: "flex-nowrap md:flex-wrap flex gap-1 text-sm w-max md:w-full",
              separator: "text-gray-400",
            }}
          >
            <Anchor
              component={Link}
              href="/"
              className="text-xs whitespace-nowrap"
            >
              Home
            </Anchor>
            <Anchor
              component={Link}
              href="/search"
              className="text-xs whitespace-nowrap"
            >
              Products
            </Anchor>
            <Anchor
              component={Link}
              href="#"
              className="text-xs whitespace-nowrap text-gray-http://localhost:3001/product-ingredient/glycerin00 hover:no-underline"
            >
              {ingredient?.title || handler}
            </Anchor>
          </Breadcrumbs>
        </div>
        {/*
        <div className="mb-4">
          {ingredient?.productCount !== undefined && (
            <p className="text-sm text-gray-500">
              {ingredient.productCount} products
            </p>
          )}
        </div>*/}

        <SearchBoilerplate
          sortBy={sortBy}
          ingredients={handler}
          categories={categories}
          collections={collections}
          attributes={attributes}
          minPrice={minPrice}
          maxPrice={maxPrice}
          page={page}
          limit={limit}
          minRating={minRating}
          brands={brands}
        />
      </div>
      <div className="container mb-10">
        {ingredient?.description && (
          <>
            <Divider className="my-10" />
            <Spoiler
              maxHeight={70}
              classNames={{
                control: "text-sm text-blue-400",
              }}
              showLabel="Show more"
              hideLabel="Show less"
            >
              <div
                className="prose prose-sm max-w-full"
                dangerouslySetInnerHTML={{ __html: ingredient?.description }}
              />
            </Spoiler>
          </>
        )}
        <div className="mb-10 mt-16">
          <Divider className="my-10" />
        </div>
      </div>
    </>
  );
};

export default IngredientTemplate;
