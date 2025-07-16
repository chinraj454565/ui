import { PageClient } from "@/api/clients/PageKyClient"
import ShadowDOMComponent from "@/modules/common/components/shadow-component"
import { wsrvLoader } from "@/modules/core/lib/image-loader"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export const generateStaticParams = async () => {
  const client = new PageClient()

  try {
    const pages = await client.all()
    return pages.data?.map((page) => ({ handle: page.handle })) ?? []
  } catch (error) {
    console.error("Error in generateStaticParams:", error)
    return []
  }
}

export const generateMetadata = async ({
  params,
}: {
  params: { handle: string }
}): Promise<Metadata> => {
  const client = new PageClient()
  const page = await client.one(params.handle)
  return {
    title: page.data?.title,
    description: page.data?.metaDescription,
    keywords: page.data?.metaKeywords,
    robots: page.data?.metaRobots,
    openGraph: {
      title: page.data?.metaTitle ?? page.data?.title,
      description: page.data?.metaDescription ?? "",
      images: page.data?.ogImage
        ? "https://" +
          wsrvLoader({
            src: process.env.NEXT_PUBLIC_ASSETS_URL + "/" + page.data.ogImage,
            width: 1200,
            height: 630,
          })
        : undefined,
      type:
        (page?.data?.ogType as "website" | "article" | undefined) ?? "website",
      siteName: "BeautyBarn",
    },
    twitter: {
      title: page.data?.metaTitle ?? page.data?.title,
      description: page.data?.metaDescription ?? "",
      images: page.data?.ogImage
        ? "https://" +
          wsrvLoader({
            src: process.env.NEXT_PUBLIC_ASSETS_URL + "/" + page.data.ogImage,
            width: 1200,
            height: 630,
          })
        : undefined,
      site: "https://www.beautybarn.in",
      creator: "@beautybarn",
    },
  }
}

export default async function Page({ params }: { params: { handle: string } }) {
  const client = new PageClient()
  let page

  try {
    page = await client.one(params.handle)
    if (!page.data) {
      return {
        title: "Page Not Found",
        description: "This page is not available.",
        openGraph: {
          title: "Page Not Found",
          description: "This page is not available.",
        },
      }
    }
    if (page.statusCode === 404 || !page.data) return notFound()
  } catch (err) {
    console.error("Error in generateStaticParams:", err)
    // Return an empty array to prevent build errors
    return []
  }

  const pageData = page.data
  return (
    <>
      {pageData?.template === "html" ? (
        <div className='container'>
          <ShadowDOMComponent
            htmlContent={pageData?.content ?? ""}
            type='html'
          />
        </div>
      ) : (
        <article className='max-w-7xl mx-auto py-10 px-4 container'>
          <div className='prose max-w-none'>
            <ShadowDOMComponent
              htmlContent={pageData?.content ?? ""}
              type='markdown'
            />
          </div>
        </article>
      )}

      {pageData?.schema && pageData?.schema !== "{}" && (
        <script
          dangerouslySetInnerHTML={{ __html: pageData.schema }}
          type='application/ld+json'
        />
      )}
    </>
  )
}
