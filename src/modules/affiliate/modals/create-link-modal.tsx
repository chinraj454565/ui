"use client";

import {
  Modal,
  Button,
  TextInput,
  Stack,
  Text,
  Tabs,
  Loader,
  Center,
  SimpleGrid,
  Card,
  Image,
  Group,
  Badge,
  Pagination,
  Box,
  UnstyledButton,
} from "@mantine/core";
import { useState, useMemo } from "react";
import type { FC } from "react";
import { useCreateAffiliateLink } from "../mutations/use-create-affiliate-link";
import {
  AffiliateLinkType,
  AffiliateProduct,
  AffiliateBrand,
} from "@/modules/types/affiliate";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/api";
import { TbCheck, TbSearch } from "react-icons/tb";
import { useDebouncedValue } from "@mantine/hooks";
import OImage from "@/modules/common/components/o-image";

interface CreateLinkModalProps {
  opened: boolean;
  onClose: () => void;
}

const ITEMS_PER_PAGE = 6;

const CreateLinkModal: FC<CreateLinkModalProps> = ({ opened, onClose }) => {
  const [linkType, setLinkType] = useState<AffiliateLinkType>("PRODUCT");
  const [selectedProduct, setSelectedProduct] =
    useState<AffiliateProduct | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<AffiliateBrand | null>(
    null,
  );
  const [productSearchQuery, setProductSearchQuery] = useState("");
  const [brandSearchQuery, setBrandSearchQuery] = useState("");
  const [debouncedProductSearch] = useDebouncedValue(productSearchQuery, 300);
  const [debouncedBrandSearch] = useDebouncedValue(brandSearchQuery, 300);
  const [productPage, setProductPage] = useState(1);
  const [brandPage, setBrandPage] = useState(1);

  const createLink = useCreateAffiliateLink();

  // Fetch products for selection with pagination and commission info
  const { data: productsData, isLoading: productsLoading } = useQuery({
    queryKey: ["affiliate-products", debouncedProductSearch, productPage],
    queryFn: async () => {
      const response = await api.affiliate.getProductsForAffiliate({
        limit: ITEMS_PER_PAGE,
        page: productPage,
        search: debouncedProductSearch || undefined,
      });
      return response.data;
    },
    enabled: linkType === "PRODUCT" && opened,
  });

  // Fetch brands for selection with pagination and commission info
  const { data: brandsData, isLoading: brandsLoading } = useQuery({
    queryKey: ["affiliate-brands", debouncedBrandSearch, brandPage],
    queryFn: async () => {
      const response = await api.affiliate.getBrandsForAffiliate({
        limit: ITEMS_PER_PAGE,
        page: brandPage,
        search: debouncedBrandSearch || undefined,
      });
      return response.data;
    },
    enabled: linkType === "BRAND" && opened,
  });

  const products = productsData?.data || [];
  const productsMeta = productsData?.meta || { total: 0 };
  const totalProductPages = Math.ceil(productsMeta.total / ITEMS_PER_PAGE);

  const brands = brandsData?.data || [];
  const brandsMeta = brandsData?.meta || { total: 0 };
  const totalBrandPages = Math.ceil(brandsMeta.total / ITEMS_PER_PAGE);

  const targetId = useMemo(() => {
    if (linkType === "PRODUCT" && selectedProduct) {
      return selectedProduct.id;
    }
    if (linkType === "BRAND" && selectedBrand) {
      return selectedBrand.id;
    }
    return null;
  }, [linkType, selectedProduct, selectedBrand]);

  const handleSubmit = () => {
    if (!targetId) return;

    createLink.mutate(
      { linkType, targetId },
      {
        onSuccess: () => {
          handleClose();
        },
      },
    );
  };

  const handleClose = () => {
    setSelectedProduct(null);
    setSelectedBrand(null);
    setProductSearchQuery("");
    setBrandSearchQuery("");
    setProductPage(1);
    setBrandPage(1);
    onClose();
  };

  const handleTabChange = (value: string | null) => {
    if (value) {
      setLinkType(value as AffiliateLinkType);
      setSelectedProduct(null);
      setSelectedBrand(null);
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Create Affiliate Link"
      size="lg"
    >
      <Stack gap="md">
        <Tabs value={linkType} onChange={handleTabChange}>
          <Tabs.List grow>
            <Tabs.Tab value="PRODUCT">Product Link</Tabs.Tab>
            <Tabs.Tab value="BRAND">Brand Link</Tabs.Tab>
          </Tabs.List>
        </Tabs>

        {linkType === "PRODUCT" && (
          <>
            <TextInput
              placeholder="Search products..."
              value={productSearchQuery}
              onChange={(e) => {
                setProductSearchQuery(e.target.value);
                setProductPage(1);
              }}
              leftSection={<TbSearch size={16} />}
            />

            {productsLoading ? (
              <Center py="xl">
                <Loader size="sm" />
              </Center>
            ) : products.length === 0 ? (
              <Center py="xl">
                <Text c="dimmed">No products found</Text>
              </Center>
            ) : (
              <>
                <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
                  {products.map((product: AffiliateProduct) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      selected={selectedProduct?.id === product.id}
                      onSelect={() => setSelectedProduct(product)}
                    />
                  ))}
                </SimpleGrid>

                {totalProductPages > 1 && (
                  <Center>
                    <Pagination
                      total={totalProductPages}
                      value={productPage}
                      onChange={setProductPage}
                      size="sm"
                    />
                  </Center>
                )}
              </>
            )}

            <Text size="xs" c="dimmed">
              Create a link for a specific product. You&apos;ll earn commission
              when someone purchases this product through your link.
            </Text>
          </>
        )}

        {linkType === "BRAND" && (
          <>
            <TextInput
              placeholder="Search brands..."
              value={brandSearchQuery}
              onChange={(e) => {
                setBrandSearchQuery(e.target.value);
                setBrandPage(1);
              }}
              leftSection={<TbSearch size={16} />}
            />

            {brandsLoading ? (
              <Center py="xl">
                <Loader size="sm" />
              </Center>
            ) : brands.length === 0 ? (
              <Center py="xl">
                <Text c="dimmed">No brands found</Text>
              </Center>
            ) : (
              <>
                <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
                  {brands.map((brand: AffiliateBrand) => (
                    <BrandCard
                      key={brand.id}
                      brand={brand}
                      selected={selectedBrand?.id === brand.id}
                      onSelect={() => setSelectedBrand(brand)}
                    />
                  ))}
                </SimpleGrid>

                {totalBrandPages > 1 && (
                  <Center>
                    <Pagination
                      total={totalBrandPages}
                      value={brandPage}
                      onChange={setBrandPage}
                      size="sm"
                    />
                  </Center>
                )}
              </>
            )}

            <Text size="xs" c="dimmed">
              Create a link for an entire brand. You&apos;ll earn commission
              when someone purchases any product from this brand through your
              link.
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
  );
};

interface ProductCardProps {
  product: AffiliateProduct;
  selected: boolean;
  onSelect: () => void;
}

const ProductCard: FC<ProductCardProps> = ({ product, selected, onSelect }) => {
  const commissionLabel =
    product.commissionType === "FIXED"
      ? `₹${product.commissionRate}`
      : `${product.commissionRate}%`;

  return (
    <UnstyledButton onClick={onSelect} w="100%">
      <Card
        shadow="sm"
        padding="sm"
        radius="md"
        withBorder
        style={{
          borderColor: selected ? "var(--mantine-color-pink-5)" : undefined,
          borderWidth: selected ? 2 : 1,
          position: "relative",
        }}
      >
        {selected && (
          <Box
            pos="absolute"
            top={8}
            right={8}
            style={{
              zIndex: 1,
              backgroundColor: "var(--mantine-color-pink-5)",
              borderRadius: "50%",
              width: 24,
              height: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <TbCheck size={14} color="white" />
          </Box>
        )}

        <Card.Section>
          <OImage
            src={product.thumbnail || "/placeholder-product.png"}
            height={120}
            width={100}
            alt={product.title}
            fit="contain"
          />
        </Card.Section>

        <Stack gap={4} mt="sm">
          <Text size="sm" fw={500} lineClamp={2}>
            {product.title}
          </Text>

          <Group gap="xs">
            {product.priceStart > 0 && (
              <Text size="xs" c="dimmed">
                ₹{product.priceStart.toLocaleString()}
              </Text>
            )}
            <Badge
              size="xs"
              variant="light"
              color={product.hasCustomCommission ? "blue" : "green"}
            >
              {commissionLabel} commission
            </Badge>
          </Group>
        </Stack>
      </Card>
    </UnstyledButton>
  );
};

interface BrandCardProps {
  brand: AffiliateBrand;
  selected: boolean;
  onSelect: () => void;
}

const BrandCard: FC<BrandCardProps> = ({ brand, selected, onSelect }) => {
  const commissionLabel =
    brand.commissionType === "FIXED"
      ? `₹${brand.commissionRate}`
      : `${brand.commissionRate}%`;

  return (
    <UnstyledButton onClick={onSelect} w="100%">
      <Card
        shadow="sm"
        padding="sm"
        radius="md"
        withBorder
        style={{
          borderColor: selected ? "var(--mantine-color-pink-5)" : undefined,
          borderWidth: selected ? 2 : 1,
          position: "relative",
        }}
      >
        {selected && (
          <Box
            pos="absolute"
            top={8}
            right={8}
            style={{
              zIndex: 1,
              backgroundColor: "var(--mantine-color-pink-5)",
              borderRadius: "50%",
              width: 24,
              height: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <TbCheck size={14} color="white" />
          </Box>
        )}

        <Card.Section>
          <OImage
            src={brand.image || "/placeholder-brand.png"}
            height={100}
            alt={brand.title}
            fit="contain"
            width={150}
          />
        </Card.Section>

        <Stack gap={4} mt="sm">
          <Text size="sm" fw={500} lineClamp={1}>
            {brand.title}
          </Text>

          <Group gap="xs">
            {brand.productCount !== undefined && (
              <Text size="xs" c="dimmed">
                {brand.productCount} products
              </Text>
            )}
            <Badge
              size="xs"
              variant="light"
              color={brand.hasCustomCommission ? "blue" : "green"}
            >
              {commissionLabel} commission
            </Badge>
          </Group>
        </Stack>
      </Card>
    </UnstyledButton>
  );
};

export default CreateLinkModal;
