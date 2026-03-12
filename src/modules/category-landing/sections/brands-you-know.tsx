"use client";
import OImage from "@/modules/common/components/o-image";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import {
  Box,
  Button,
  Grid,
  Image,
  Stack,
  Text,
  Title,
  Paper,
} from "@mantine/core";
import Link from "next/link";

const brands = [
  {
    id: 1,
    bgImage: "static-images/categories-brands-to-know/COSRX.png",
    logo: "/brands/1-1.png",
    discount: "Up to 15% OFF on Viral COSRX products",
    url: "/brands/cosrx",
  },
  {
    id: 2,
    bgImage: "static-images/categories-brands-to-know/Axis-Y.png",
    logo: "/brands/2-2.png",
    discount: "Up to 35% OFF on Axis-Y Bestsellers ",
    url: "/brands/axis-y",
  },
  {
    id: 3,
    bgImage: "static-images/categories-brands-to-know/Numbuzin.png",
    logo: "/brands/3-3.png",
    discount: "Top Deals on Numbuzin brightening products ",
    url: "/brands/numbuzin",
  },
  {
    id: 4,
    bgImage: "static-images/categories-brands-to-know/Im-From.png",
    logo: "/brands/4-4.png",
    discount: "Up to 40% on Rice, Mugwort, Ginseng skincare",
    url: "/brands/im-from",
  },
];

export default function BrandsToKnow() {
  const { data } = useDynamicLink({
    slug: "web-categories-below-shop-by-concern",
  });
  return (
    <Box py="xl" px="md" className="container bg-[#F6E4E8] rounded-md">
      <Title order={2} ta="center" mb="lg">
        {data?.data?.title || 'Brands To Know'}
      </Title>
      <Grid gutter="lg">
        {data?.data?.links?.map((brand, index) => (
          <Grid.Col span={{ base: 12, xs: 6, sm: 6, md: 3 }} key={index}>
            <Paper radius="md" p="md" bg="#F6E4E8">
              {/* Image Container with Overlay */}
              <Box pos="relative">
                <OImage
                  src={brand.image}
                  alt="brand background"
                  width={300}
                  height={300}
                  className="w-full h-full object-cover rounded-md"
                  fit="cover"
                />

                {/* Transparent Overlay */}
                {/* <Box
                  pos="absolute"
                  bottom={0}
                  left={0}
                  right={0}
                  h={40}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.6)",
                    borderBottomLeftRadius: 8,
                    borderBottomRightRadius: 8,
                  }}
                /> */}

                {/* Logo on top of overlay */}
                {/* <Image
                  src={brand.logo}
                  alt="brand logo"
                  w={120}
                  h={100}
                  fit="contain"
                  pos="absolute"
                  bottom={-30}
                  left="50%"
                  style={{ transform: "translateX(-50%)" }}
                />*/}
              </Box>

              {/* Text + Button */}
              <Stack align="center" mt="sm" gap="xs">
                <Text size="sm" ta="center">
                  {brand.metadata?.discount}
                </Text>
                <Link href={brand.url} passHref>
                  <Button
                    component="a"
                    variant="outline"
                    color="primary"
                    size="sm"
                    mt="xs"
                    radius="sm"
                  >
                    Shop Now
                  </Button>
                </Link>
              </Stack>
            </Paper>
          </Grid.Col>
        ))}
      </Grid>
    </Box>
  );
}
