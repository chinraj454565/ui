import ResponseRender from "@/components/common/response-render";
import SearchCard from "@/modules/search/components/search-card";
import SearchCardLoader from "@/modules/search/components/search-card-loader";
import { useSearchProducts } from "@/modules/search/queries/use-search";
import { IProduct } from "@/modules/types/product";
import { Badge, Skeleton, Text } from "@mantine/core";
import { FC, useEffect, useState } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

interface RewardProductListProps {
  minPoint: number;
  maxPoint?: number;
  limit?: number;
}

// Sort options for the products
const sortOptions = [
  { label: "Relevance", value: "relevance" },
  { label: "Best Selling", value: "best-selling" },
  { label: "Top Rated", value: "top-rated" },
  { label: "New", value: "new" },
];

/**
 * RewardProductList component for displaying products that can be redeemed with specific reward points
 *
 * @param minPoint - The minimum number of reward points required for the products
 * @param maxPoint - The maximum number of reward points required (optional)
 * @param limit - Maximum number of products to display (default: 20)
 */
const RewardProductList: FC<RewardProductListProps> = ({
  minPoint,
  maxPoint,
  limit = 20,
}) => {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [sortBy, setSortBy] = useState<string>("relevance"); // Default sort by relevance

  // Calculate min and max price based on points (1 point = 10 rupees)
  const minPrice = minPoint * 10;
  const maxPrice = maxPoint ? maxPoint * 10 : undefined;

  // Fetch products using the search API with price range filter
  const { data: searchResponse, isLoading } = useSearchProducts({
    limit: String(limit),
    page: "1",
    minPrice: String(minPrice),
    maxPrice: maxPrice ? String(maxPrice) : undefined,
    sortBy: sortBy,
  });

  // Update products state when search response changes
  useEffect(() => {
    if (searchResponse?.pages[0]?.data?.data?.products) {
      // Filter products by price range if needed
      const filteredProducts =
        searchResponse.pages[0].data.data.products.filter(
          (product: IProduct) => {
            // Get the price of the first variant or use priceStart
            const productPrice =
              product.variants[0]?.currentPrice || product.priceStart;

            // Check if the product price is within the range
            return (
              productPrice >= minPrice &&
              (!maxPrice || productPrice <= maxPrice)
            );
          }
        );

      setProducts(filteredProducts);
    }
  }, [searchResponse, minPrice, maxPrice]);

  return (
    <ResponseRender
      data={products}
      loading={isLoading}
      loader={
        <div>
          <div className="flex justify-end mb-4">
            <Skeleton height={36} width={180} />
          </div>
          <Swiper
            slidesPerView="auto"
            spaceBetween={10}
            modules={[Navigation]}
            navigation
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <SwiperSlide
                key={index}
                className="h-auto py-3 max-h-[500px] lg:max-h-[450px] w-[180px] md:w-[199px] "
              >
                <SearchCardLoader />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      }
      render={(data) => (
        <div>
          <Swiper
            slidesPerView="auto"
            spaceBetween={5}
            modules={[Navigation]}
            navigation
          >
            {data.map((product, index) => {
              // Calculate required points based on product price (price ÷ 10)
              const productPrice =
                product.variants[0]?.currentPrice || product.priceStart;
              const requiredPoints = Math.ceil(productPrice / 10);

              return (
                <SwiperSlide
                  key={product.id || index}
                  className="h-auto py-3 max-h-[500px] lg:max-h-[450px] w-[180px] md:w-[199px] "
                >
                  <div className="relative">
                    <SearchCard product={product} />
                    <Badge
                      className="absolute top-8 left-2"
                      color="green"
                      variant="filled"
                      size="sm"
                    >
                      {requiredPoints} Points
                    </Badge>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      )}
      empty={
        <div className="text-center py-10">
          <Text className="text-2xl font-bold text-gray-700">
            {maxPoint
              ? `No products available for ${minPoint}-${maxPoint} points`
              : `No products available for ${minPoint}+ points`}
          </Text>
          <Text className="text-gray-500 mt-2">
            Check back later for new reward products
          </Text>
        </div>
      }
    />
  );
};

export default RewardProductList;
