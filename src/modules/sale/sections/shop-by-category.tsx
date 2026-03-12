"use client";
import {
  Box,
  Button,
  Grid,
  Stack,
  Text,
  Title,
  Paper,
  Image,
} from "@mantine/core";
import Link from "next/link";
import { shopByCategories } from "../data/categories"; // Assuming this data structure is correct
import { LuChevronRight } from "react-icons/lu";
import OImage from "@/modules/common/components/o-image";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";

export default function ShopByCategory() {
  const { data } = useDynamicLink({
    slug: "web-categories-below-limited-time-deals",
  });
  return (
    <Box py="xl" px="md" className="container rounded-lg  space-y-4">
      <div className="bg-[#F6E4E8] py-4 rounded-lg px-6">
        <div className="flex items-center  justify-between">
          <Title order={2} mb="lg" className="ps-3">
            Shop By Category
          </Title>
          <Link
            href="/categories"
            className="flex items-center gap-2 font-medium"
          >
            View all <LuChevronRight />
          </Link>
        </div>
        <Grid gutter="lg">
          {data?.data?.links?.map((category, index) => (
            <Grid.Col span={{ base: 12, xs: 6, sm: 6, md: 4 }} key={index}>
              <Paper radius="md" p="md" bg="#F6E4E8" className="m-auto">
                {/* Image Container with Overlay */}
                <Box pos="relative">
                  <OImage
                    src={category.image}
                    alt="category background"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover rounded-md"
                    fit="cover"
                  />

                  {/* Transparent Overlay */}
                  <Box
                    pos="absolute"
                    bottom={0}
                    left={0}
                    right={0}
                    h={50}
                    style={{
                      backgroundColor: "rgba(37, 36, 36, 0.1)",
                      borderBottomLeftRadius: 8,
                      borderBottomRightRadius: 8,
                    }}
                  />
                  <Text
                    size="xl"
                    ta="center"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold text-white"
                  >
                    {category.text}
                  </Text>

                  {/* Logo on top of overlay */}
                  {/* <Image
                    src={category.logo}
                    alt='category logo'
                    w={120}
                    h={100}
                    fit='contain'
                    pos='absolute'
                    bottom={-30}
                    left='50%'
                    style={{ transform: "translateX(-50%)" }}
                  /> */}
                </Box>

                {/* Text + Button */}
                <Stack
                  align="center"
                  mt="sm"
                  gap="xs"
                  className="max-w-[90%] mx-auto"
                >
                  <Text size="xl" ta="center">
                    {category.metadata?.description}
                  </Text>
                  <Link href={category.url} passHref>
                    <Button
                      component="a"
                      variant="outline"
                      color="primary"
                      size="md"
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
      </div>
    </Box>
  );
}
