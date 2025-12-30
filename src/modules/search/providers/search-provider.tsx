import { IProduct } from "@/modules/types/product";
import { createContext, useContext } from "react";

interface ISearchBrand {
  id: string;
  name: string;
  handle: string;
  productCount: number;
}

interface ISearchIngredient {
  id: string;
  name: string;
  slug: string;
  productCount: number;
}

interface ISearchAttribute {
  title: string;
  code: string;
  values: {
    value: string;
    productCount: number;
  }[];
}

interface ISearchContext {
  products: IProduct[];
  brands: ISearchBrand[];
  ingredients: ISearchIngredient[];
  attributes: ISearchAttribute[];
  meta: {
    total: number;
    items: number;
    perPage: number;
    currentPage: number;
    lastPage: number;
  };
  ratingsCounts: {
    [key: number]: number;
  };
  loading: boolean;
  loadingMore: boolean;
}

export const SearchContext = createContext<ISearchContext>({
  products: [],
  brands: [],
  ingredients: [],
  attributes: [],
  meta: {
    total: 0,
    items: 0,
    perPage: 0,
    currentPage: 0,
    lastPage: 0,
  },
  ratingsCounts: {
    4: 0,
    3: 0,
    2: 0,
    1: 0,
  },
  loading: false,
  loadingMore: false,
});

interface ISearchProviderProps {
  children: React.ReactNode;
  products: IProduct[];
  brands: ISearchBrand[];
  ingredients: ISearchIngredient[];
  attributes: ISearchAttribute[];
  currentPage?: string | null;
  meta: {
    total: number;
    items: number;
    perPage: number;
    currentPage: number;
    lastPage: number;
  };
  ratingsCounts: {
    [key: number]: number;
  };
  loading: boolean;
  loadingMore: boolean;
  showFilters?: {
    brands?: boolean;
    categories?: boolean;
    collections?: boolean;
    ingredients?: boolean;
    attributes?: boolean;
  };
}

export const SearchProvider = ({
  children,
  products,
  brands,
  ingredients,
  attributes,
  meta,
  loading,
  loadingMore,
  showFilters,
  ratingsCounts,
}: ISearchProviderProps) => {
  return (
    <SearchContext.Provider
      value={{
        products,
        brands,
        ingredients,
        attributes,
        meta,
        ratingsCounts,
        loading,
        loadingMore,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return context;
};
