"use client";

import { useCategory } from "../queries/use-category";

interface CategoryDetailProps {
  handle: string;
}

export default function CategoryDetail({ handle }: CategoryDetailProps) {
  const { category, isLoading } = useCategory(handle);

  if (isLoading) {
    return (
      <section className="py-6 bg-white">
        <div className="container px-4 animate-pulse">
          <div className="h-6 w-40 bg-gray-200 rounded mb-3"></div>
          <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-4/5 bg-gray-200 rounded"></div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-6 bg-white">
      <div className="container px-4">
        <h2 className="text-xl md:text-2xl font-semibold">{category?.metadata?.pageTitle || category?.name}</h2>
        <p className="mt-2 text-sm md:text-base">{category?.metadata?.pageDescription || category?.description}</p>
      </div>
    </section>
  );
}
