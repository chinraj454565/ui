"use client";
import { cn } from "@/libs/cn";
import { ISearchProductsParams } from "@/modules/types/search";
import { Anchor, Button } from "@mantine/core";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type FC, type ReactNode } from "react";
import { SearchProvider } from "../providers/search-provider";
import { useSearchProducts } from "../queries/use-search";
import SearchPage from "./search-page";

interface SearchBoilerplateProps extends ISearchProductsParams {
  sidebarContent?: ReactNode;
  headerContent?: ReactNode;
  showFilters?: {
    brands?: boolean;
    categories?: boolean;
    collections?: boolean;
    ingredients?: boolean;
    attributes?: boolean;
  };
}

const items = [
  { title: "Makeup", href: "/makeup" },
  { title: "Cheek", href: "/makeup/cheek" },
  { title: "Blush", href: "/makeup/cheek/blush" },
].map((item, index) => (
  <Anchor
    size="xs"
    className={cn("text-gray-500", {
      "text-black": index === 2,
    })}
    component={Link}
    href={item.href}
    key={index}
  >
    {item.title}
  </Anchor>
));

const SearchBoilerplate: FC<SearchBoilerplateProps> = ({
  sidebarContent,
  headerContent,
  q,
  brands,
  categories,
  collections,
  ingredients,
  attributes,
  minPrice,
  maxPrice,
  page,
  limit,
  minRating,
  sortBy,
  currentPage,
  inStock,
  tag,
  showFilters,
}) => {
  const {
    data: searchResponse,
    isLoading,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useSearchProducts({
    q: q || undefined,
    brands: brands || undefined,
    categories: categories || undefined,
    collections: collections || undefined,
    ingredients: ingredients || undefined,
    attributes: attributes || undefined,
    minPrice: minPrice ? String(minPrice) : undefined,
    maxPrice: maxPrice ? String(maxPrice) : undefined,
    page: page ? String(page) : undefined,
    limit: limit ? String(limit) : "20",
    minRating: minRating ? String(minRating) : undefined,
    sortBy: sortBy || undefined,
    currentPage,
    inStock: inStock ? String(inStock) : undefined,
    tag: tag || undefined,
  });

  const [brandsState, setBrandsState] = useState<
    {
      id: string;
      handle: string;
      name: string;
      productCount: number;
    }[]
  >([]);
  const [ingredientsState, setIngredientsState] = useState<
    {
      id: string;
      slug: string;
      name: string;
      productCount: number;
    }[]
  >([]);
  const [attributesState, setAttributesState] = useState<
    {
      title: string;
      code: string;
      values: {
        value: string;
        productCount: number;
      }[];
    }[]
  >([]);
  const [ratingsCounts, setRatingsCounts] = useState<{
    [key: string]: number;
  }>({});

  const allProducts =
    searchResponse?.pages.flatMap((page) => page.data?.data?.products || []) ||
    [];

  // Temporary debug logging
  if (searchResponse?.pages?.length) {
    console.log("Debug - Pages:", searchResponse.pages.length);
    console.log(
      "Debug - First page products:",
      searchResponse.pages[0]?.data?.data?.products?.length,
    );
    console.log("Debug - All products:", allProducts.length);
    console.log("Debug - First page structure:", searchResponse.pages[0]?.data);
  }
  const lastPage = searchResponse?.pages[searchResponse.pages.length - 1];
  const firstPage = searchResponse?.pages[0];

  useEffect(() => {
    if (lastPage && !isLoading && !isFetchingNextPage) {
      const newBrands = lastPage.data?.data?.brands || [];
      // When a brand filter is active, the API's brand facet only contains
      // the brand(s) being filtered on. Merge with the brands we've already
      // seen so the user can still toggle to other brands.
      setBrandsState((prev) => {
        if (!brands) return newBrands;
        const map = new Map(prev.map((b) => [b.id, b]));
        newBrands.forEach((nb) => map.set(nb.id, nb));
        return Array.from(map.values());
      });
      setIngredientsState(lastPage.data?.data?.ingredients || []);
      setAttributesState(lastPage.data?.data?.attributes || []);
      setRatingsCounts(lastPage.data?.data?.ratingsCounts || {});
    }
  }, [lastPage, isLoading, isFetchingNextPage, brands]);

  return (
    <SearchProvider
      showFilters={showFilters}
      products={allProducts}
      brands={brandsState}
      ingredients={ingredientsState}
      currentPage={currentPage}
      attributes={attributesState}
      loading={isLoading}
      loadingMore={isFetchingNextPage}
      ratingsCounts={ratingsCounts}
      meta={
        lastPage?.data?.meta || {
          total: 0,
          items: 0,
          perPage: 0,
          currentPage: 0,
          lastPage: 0,
        }
      }
    >
      <SearchPage
        sidebarContent={sidebarContent}
        headerContent={headerContent}
      />

      {allProducts.length > 0 && (
        <p className="text-sm text-gray-500 mb-4 text-center">
          Showing {allProducts.length} of{" "}
          {searchResponse?.pages[0]?.data?.meta?.total}{" "}
          {searchResponse?.pages[0]?.data?.meta?.total === 1
            ? "result"
            : "results"}{" "}
        </p>
      )}
      {hasNextPage && (
        <div className="text-center mb-4">
          <Button
            loading={isFetchingNextPage}
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
          >
            {isFetchingNextPage ? "Loading more..." : "Load more"}
          </Button>
        </div>
      )}
    </SearchProvider>
  );
};

export default SearchBoilerplate;
