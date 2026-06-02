"use client";

import { api } from "@/api";
import { ICartLine } from "@/modules/types/cart";
import { IProduct } from "@/modules/types/product";
import { useQueries } from "@tanstack/react-query";
import { useMemo } from "react";

/**
 * Fetch the IProduct rows for a list of cart lines and return them as a
 * Map keyed by productId.
 *
 * Background — the new `/store/cart` endpoint only carries `productId`
 * and `variantId` on each line, no embedded product or variant. The
 * CartProvider hydrator therefore stubs `product: {}` /
 * `productVariant: undefined` on the legacy `cart.lineItems[]` shape, so
 * any UI that wants name / image / price has to resolve products
 * itself.
 *
 * The new backend exposes no `GET /store/product/:id` route — only
 * `/store/product-search`, which has no `ids[]` filter exposed in
 * `ISearchProductsParams`. We pass the productId through as the `q`
 * (free-text) parameter; Typesense indexes the ID alongside the title,
 * so a `q=<uuid>&limit=1` query returns the matching product.
 *
 * Queries run in parallel via `useQueries` and are cached under the
 * `["product", productId]` key for 5 min, so subsequent renders within
 * a session (and the cart -> checkout transition) reuse the cache.
 */
export const useCartLineProducts = (lines: ICartLine[]) => {
  const uniqueProductIds = useMemo(
    () => Array.from(new Set(lines.map((l) => l.productId).filter(Boolean))),
    [lines],
  );

  const results = useQueries({
    queries: uniqueProductIds.map((productId) => ({
      queryKey: ["product", productId] as const,
      queryFn: async (): Promise<IProduct | null> => {
        const response = await api.product.search({
          q: productId,
          limit: "1",
        });
        const products = (response.data?.data?.products ?? []) as IProduct[];
        // Defensive: only accept a match whose id == productId so a
        // false positive from a fuzzy keyword match can't surface the
        // wrong product into the cart.
        return products.find((p) => p.id === productId) ?? null;
      },
      enabled: !!productId,
      staleTime: 5 * 60 * 1000,
    })),
  });

  const productsById = useMemo(() => {
    const map = new Map<string, IProduct>();
    results.forEach((result, idx) => {
      const product = result.data;
      if (product) map.set(uniqueProductIds[idx], product);
    });
    return map;
  }, [results, uniqueProductIds]);

  const isLoading = results.some((r) => r.isLoading);

  return { productsById, isLoading };
};
