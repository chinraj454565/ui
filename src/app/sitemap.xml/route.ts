import { NextResponse } from "next/server"
import { kyApi } from "@/api/ky-api"
import { BrandKyClient } from "@/api/clients/BrandKyClient"
import { CategoryClient } from "@/api/clients/CategoryClient"
import { PageClient } from "@/api/clients/PageKyClient"

const PAGE_SIZE = 1000

async function countProducts() {
  const r = await kyApi.product.all({ limit: 1, page: 1 })
  return r.meta?.total ?? (r.data?.length ?? 0)
}
async function countBrands() {
  const client = new BrandKyClient()
  const r = await client.all({ limit: 1, page: 1 })
  return r.meta?.total ?? (r.data?.length ?? 0)
}
async function countCategories() {
  const client = new CategoryClient()
  const r = await client.all({ limit: 1, page: 1 })
  return r.data?.meta?.total ?? (r.data?.data?.length ?? 0)
}
async function countTags() {
  const r = await kyApi.tag.all({ limit: 1, page: 1 })
  return r.meta?.total ?? (r.data?.length ?? 0)
}
async function countPages() {
  const client = new PageClient()
  const r = await client.all()
  return r.data?.length ?? 0
}

export async function GET() {
  const BASE = process.env.NEXT_PUBLIC_BASE_URL!

  const [products, brands, categories, tags, pages] = await Promise.all([
    countProducts(),
    countBrands(),
    countCategories(),
    countTags(),
    countPages(),
  ])

  const pagesNeeded = (n: number) => Math.max(1, Math.ceil(n / PAGE_SIZE))
  const parts: string[] = []

  for (let i = 0; i < pagesNeeded(products); i++) {
    parts.push(`<sitemap><loc>${BASE}/product/sitemap/${i}.xml</loc></sitemap>`) 
  }
  for (let i = 0; i < pagesNeeded(brands); i++) {
    parts.push(`<sitemap><loc>${BASE}/brands/sitemap/${i}.xml</loc></sitemap>`) 
  }
  for (let i = 0; i < pagesNeeded(categories); i++) {
    parts.push(`<sitemap><loc>${BASE}/product-category/sitemap/${i}.xml</loc></sitemap>`) 
  }
  for (let i = 0; i < pagesNeeded(tags); i++) {
    parts.push(`<sitemap><loc>${BASE}/product-tag/sitemap/${i}.xml</loc></sitemap>`) 
  }
  // CMS pages sitemap (single)
  parts.push(`<sitemap><loc>${BASE}/pages/sitemap.xml</loc></sitemap>`)
  // Static routes sitemap (single)
  parts.push(`<sitemap><loc>${BASE}/static/sitemap.xml</loc></sitemap>`)

  const xml = `<?xml version="1.0" encoding="UTF-8"?>` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
    parts.join("") +
    `</sitemapindex>`

  return new NextResponse(xml, { headers: { "Content-Type": "application/xml" } })
}

