"use client"
import {
  Box,
  Button,
  Grid,
  Image,
  Stack,
  Text,
  Title,
  Paper,
} from "@mantine/core"
import Link from "next/link"

const brands = [
  {
    id: 1,
    bgImage: "/brands/1.png",
    logo: "/brands/1-1.png",
    discount: "Up to 15% OFF on all COSRX products",
    url: "/brands/cosrx",
  },
  {
    id: 2,
    bgImage: "/brands/2.png",
    logo: "/brands/2-2.png",
    discount: "Up to 30% OFF on all AXIS–Y products",
    url: "/brands/axis-y",
  },
  {
    id: 3,
    bgImage: "/brands/3.png",
    logo: "/brands/3-3.png",
    discount: "Up to 25% OFF on all Numbuzin products",
    url: "/brands/numbuzin",
  },
  {
    id: 4,
    bgImage: "/brands/4.png",
    logo: "/brands/4-4.png",
    discount: "Up to 40% OFF on all I’m From products",
    url: "/brands/im-from",
  },
]

export default function BrandsToKnow() {
  return (
    <Box py='xl' px='md' className='container bg-[#F6E4E8] rounded-md'>
      <Title order={2} ta='center' mb='lg'>
        Brands To Know
      </Title>
      <Grid gutter='lg'>
        {brands.map((brand, index) => (
          <Grid.Col span={{ base: 12, xs: 6, sm: 6, md: 3 }} key={index}>
            <Paper radius='md' p='md' bg='#F6E4E8'>
              {/* Image Container with Overlay */}
              <Box pos='relative'>
                <Image
                  src={brand.bgImage}
                  alt='brand background'
                  radius='md'
                  mah={200}
                  fit='cover'
                />

                {/* Transparent Overlay */}
                <Box
                  pos='absolute'
                  bottom={0}
                  left={0}
                  right={0}
                  h={40}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.6)",
                    borderBottomLeftRadius: 8,
                    borderBottomRightRadius: 8,
                  }}
                />

                {/* Logo on top of overlay */}
                <Image
                  src={brand.logo}
                  alt='brand logo'
                  w={120}
                  h={100}
                  fit='contain'
                  pos='absolute'
                  bottom={-30}
                  left='50%'
                  style={{ transform: "translateX(-50%)" }}
                />
              </Box>

              {/* Text + Button */}
              <Stack align='center' mt='sm' gap='xs'>
                <Text size='sm' ta='center'>
                  {brand.discount}
                </Text>
                <Link href={brand.url} passHref>
                  <Button
                    component='a'
                    variant='outline'
                    color='primary'
                    size='sm'
                    mt='xs'
                    radius='sm'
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
  )
}
